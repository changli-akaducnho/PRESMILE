import entries from "./posts.json";
export const categories = [
  "Oral Care Basics",
  "Bathroom Organization",
  "Product Education",
  "Lifestyle",
] as const;
export const posts = entries; // TODO: thay bài mẫu, ảnh biên tập và ngày xuất bản chính thức.
export type Post = (typeof posts)[number];
export function postDate(post: Post) {
  return post.date
    ? new Intl.DateTimeFormat("vi-VN").format(new Date(post.date))
    : "Chưa xuất bản";
}
