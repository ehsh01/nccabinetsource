/**
 * Smooth-scroll to a homepage section (e.g. "#contact").
 * If the section isn't on the current page (e.g. on the 404 page), go to the homepage with that hash.
 */
export function scrollToSection(selector: string) {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.assign(`/${selector}`);
  }
}
