import React from "react";
import type {
  BadgeDefinition,
  BadgeEvaluationMetrics,
  EarnedBadgeRecord,
} from "../../services/userBadgesService";
import { BadgeCard } from "./BadgeCard";

interface BadgesGridProps {
  catalog: BadgeDefinition[];
  earnedMap: Map<string, EarnedBadgeRecord>;
  metrics: BadgeEvaluationMetrics;
  newlyEarnedIds: Set<string>;
  onSelectBadge: (badge: BadgeDefinition) => void;
}

export const BadgesGrid: React.FC<BadgesGridProps> = ({
  catalog,
  earnedMap,
  metrics,
  newlyEarnedIds,
  onSelectBadge,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 items-stretch">
      {catalog.map((def) => (
        <BadgeCard
          key={def.id}
          definition={def}
          earnedRecord={earnedMap.get(def.id)}
          currentMetricValue={metrics[def.metric] ?? 0}
          isNewlyEarned={newlyEarnedIds.has(def.id)}
          onSelect={() => onSelectBadge(def)}
        />
      ))}
    </div>
  );
};
