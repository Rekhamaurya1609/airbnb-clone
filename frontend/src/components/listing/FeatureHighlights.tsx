import React from "react";
import { Waves, Snowflake, DoorClosed } from "lucide-react";

export const FeatureHighlights: React.FC = () => {
  const highlights = [
    {
      icon: <Waves className="w-6 h-6 text-gray-700 shrink-0 mt-0.5" />,
      title: "Outdoor entertainment",
      desc: "The pool and alfresco dining are great for summer trips.",
    },
    {
      icon: <Snowflake className="w-6 h-6 text-gray-700 shrink-0 mt-0.5" />,
      title: "Designed for staying cool",
      desc: "Beat the heat with the A/C and ceiling fan.",
    },
    {
      icon: <DoorClosed className="w-6 h-6 text-gray-700 shrink-0 mt-0.5" />,
      title: "Self check-in",
      desc: "You can check in with the building staff.",
    },
  ];

  return (
    <div className="space-y-6 py-6 border-b border-gray-200">
      {highlights.map((h) => (
        <div key={h.title} className="flex items-start gap-5">
          {h.icon}
          <div>
            <h4 className="font-semibold text-base text-[#222222]">{h.title}</h4>
            <p className="text-sm text-gray-500 mt-0.5">{h.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
