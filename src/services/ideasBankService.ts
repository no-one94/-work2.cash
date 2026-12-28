import { collection, doc, getDocs, limit, query, where, writeBatch } from "firebase/firestore";
import { IDEA_BANK_ITEMS, type IdeaBankItem } from "../data/ideaBank";
import { auth, db } from "../lib/firebase";
import { handleFirestoreError, OperationType } from "../lib/firestoreError";

const ADMIN_EMAIL = "mooliemat@gmail.com";

export function isIdeasBankAdmin(): boolean {
  const user = auth.currentUser;
  return Boolean(user?.emailVerified && user.email === ADMIN_EMAIL);
}

export async function loadIdeasBank(): Promise<IdeaBankItem[]> {
  try {
    const q = query(
      collection(db, "ideasBank"),
      where("isActive", "==", true),
      limit(50)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return IDEA_BANK_ITEMS;
    }

    const cloudMap = new Map<string, IdeaBankItem>();
    snap.docs.forEach((docSnap) => {
      const data = docSnap.data() as IdeaBankItem;
      if (data && data.id && data.title && data.freeLearningPath) {
        cloudMap.set(data.id, data);
      }
    });

    const merged = IDEA_BANK_ITEMS.map((localItem) => {
      const cloudItem = cloudMap.get(localItem.id);
      if (!cloudItem) return localItem;
      return {
        ...localItem,
        ...cloudItem,
        warningBadge: cloudItem.warningBadge ?? localItem.warningBadge,
        warningNote: cloudItem.warningNote ?? localItem.warningNote,
        warningNoteEn: cloudItem.warningNoteEn ?? localItem.warningNoteEn,
      };
    });
    cloudMap.forEach((cloudItem, id) => {
      if (!IDEA_BANK_ITEMS.some((item) => item.id === id)) {
        merged.push(cloudItem);
      }
    });
    return merged;
  } catch {
    return IDEA_BANK_ITEMS;
  }
}

export async function seedIdeasBankAsAdmin(): Promise<number> {
  if (!isIdeasBankAdmin()) {
    throw new Error("هذه العملية متاحة لحساب الإدارة الموثّق فقط.");
  }
  const path = "ideasBank";
  try {
    const batch = writeBatch(db);
    IDEA_BANK_ITEMS.forEach((item) => {
      const ref = doc(db, "ideasBank", item.id);
      batch.set(ref, item);
    });
    await batch.commit();
    return IDEA_BANK_ITEMS.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
