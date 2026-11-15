export const contactSettingKey = "contact-use-unique-resource";

export function useUniqueContactResource() {
  return localStorage.getItem(contactSettingKey) === "true";
}
