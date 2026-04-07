import { BrutalInput } from "../../../components/ui/BrutalInput";
import { useResumeStore } from "../../../hooks/useResumeStore";

export function PersonalInfoForm() {
  const { state, updatePersonalField } = useResumeStore();
  const { personal } = state.resume;

  return (
    <div className="space-y-4">
      <BrutalInput
        label="Full Name"
        value={personal.fullName}
        onChange={(event) =>
          updatePersonalField("fullName", event.target.value)
        }
        placeholder="Luis Fonseca"
      />

      <BrutalInput
        label="Target Role"
        value={personal.targetRole}
        onChange={(event) =>
          updatePersonalField("targetRole", event.target.value)
        }
        placeholder="Software Engineer"
      />

      <BrutalInput
        label="Email"
        value={personal.email}
        onChange={(event) => updatePersonalField("email", event.target.value)}
        placeholder="you@example.com"
      />

      <BrutalInput
        label="Phone"
        value={personal.phone}
        onChange={(event) => updatePersonalField("phone", event.target.value)}
        placeholder="(555) 555-5555"
      />

      <BrutalInput
        label="Location"
        value={personal.location}
        onChange={(event) =>
          updatePersonalField("location", event.target.value)
        }
        placeholder="Fort Lauderdale, FL"
      />

      <BrutalInput
        label="Website"
        value={personal.website}
        onChange={(event) => updatePersonalField("website", event.target.value)}
        placeholder="yourportfolio.dev"
      />

      <BrutalInput
        label="LinkedIn"
        value={personal.linkedin}
        onChange={(event) =>
          updatePersonalField("linkedin", event.target.value)
        }
        placeholder="linkedin.com/in/yourname"
      />

      <BrutalInput
        label="GitHub"
        value={personal.github}
        onChange={(event) => updatePersonalField("github", event.target.value)}
        placeholder="github.com/yourname"
      />
    </div>
  );
}
