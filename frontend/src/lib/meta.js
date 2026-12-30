import { useEffect } from "react";

export const useMeta = (title, description) => {
  useEffect(() => {
    const prevTitle = document.title;
    const tag = document.querySelector('meta[name="description"]');
    const prevDesc = tag?.getAttribute("content");
    if (title) document.title = title;
    if (description && tag) tag.setAttribute("content", description);
    return () => {
      document.title = prevTitle;
      if (tag && prevDesc) tag.setAttribute("content", prevDesc);
    };
  }, [title, description]);
};
