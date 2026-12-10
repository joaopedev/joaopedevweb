import { useState, useEffect } from "react";

const parseExperience = (mdContent) => {
  const visibleContent = mdContent.replace(/<!--[\s\S]*?-->/g, "");

  return visibleContent.split(/^## /m).slice(1).map((section) => {
    const [company, roleLine, imageLine, tagsLine, ...lines] = section.split(/\r?\n/);
    const [role, duration] = roleLine.slice(2).split("|").map((value) => value.trim());
    const listMarker = lines.findIndex((line) => line.trim() === "- List Items:");
    const listItems = listMarker < 0 ? [] : lines.slice(listMarker + 1)
      .filter((line) => line.startsWith("  - "))
      .map((line) => line.slice(4).trim());

    return {
      company: company.trim(),
      position: role.slice(1, -1),
      duration,
      image: imageLine.match(/!\[[^\]]*\]\(([^)]*)\)/)?.[1] ?? "",
      tags: tagsLine.slice("- Tags:".length).trim(),
      listItems,
    };
  });
};

const ExperienceArray = () => {
  const [experience, setExperience] = useState([]);

  useEffect(() => {
    fetch("/content/Experience.md")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch markdown content");
        }
        return response.text();
      })
      .then((mdContent) => {
        setExperience(parseExperience(mdContent));
      })
      .catch((error) => {
        console.error("Error fetching markdown content:", error);
      });
  }, []);

  return experience;
};

export default ExperienceArray;
