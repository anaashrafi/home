import { CURRENT_ROLE } from "./profile";

/*
  Site-wide announcement bar. Edit freely:
  - Set `enabled: false` to hide it.
  - Change `id` whenever the message changes, so visitors who dismissed the old one see the new one.
  - `to` is an in-app route; use `href` instead for an external link.
*/
// Off by default: the bar should carry real news (a talk, a post, a new role), not
// repeat the hero. Fill in the text below and set enabled: true when there is some.
export const ANNOUNCEMENT = {
  enabled: false,
  id: "2026-12-role",
  tag: "Now",
  text: `${CURRENT_ROLE.position} at ${CURRENT_ROLE.company}. Open to speaking, mentoring and platform chats.`,
  shortText: `${CURRENT_ROLE.position} @ ${CURRENT_ROLE.company}`,
  cta: "Say hello",
  to: "/contact",
};
