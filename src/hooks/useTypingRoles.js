import { useEffect, useState } from "react";

/**
 * Types and deletes each role in sequence.
 * Returns the currently visible substring.
 */
export default function useTypingRoles(roles, typeSpeed = 85, deleteSpeed = 40, pause = 1400) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index % roles.length];

    if (!deleting && text === current) {
      const hold = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(hold);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setIndex((value) => (value + 1) % roles.length);
      return undefined;
    }

    const timer = setTimeout(
      () =>
        setText((value) =>
          deleting ? current.slice(0, value.length - 1) : current.slice(0, value.length + 1),
        ),
      deleting ? deleteSpeed : typeSpeed,
    );
    return () => clearTimeout(timer);
  }, [text, deleting, index, roles, typeSpeed, deleteSpeed, pause]);

  return text;
}