import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

// Types each word, pauses, deletes it, then moves on to the next.
export default function Typewriter({ words, className = '' }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(reduce ? words[0] : '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    let delay = deleting ? 45 : 85;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === '') delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduce]);

  return (
    <span className={className} aria-label={words.join(', ')}>
      <span aria-hidden="true" className="grad-text">
        {text}
      </span>
      <span aria-hidden="true" className="ml-1 inline-block w-[3px] animate-blink self-stretch bg-accent">
        &nbsp;
      </span>
    </span>
  );
}
