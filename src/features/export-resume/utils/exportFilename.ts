export function getResumeFilename(fullName: string) {
  const safeName = fullName.trim().toLowerCase().replace(/\s+/g, "-");

  return safeName ? `${safeName}-resume` : "role-ready-resume";
}
