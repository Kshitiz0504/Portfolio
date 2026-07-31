import {
  FiCode,
  FiLayout,
  FiServer,
  FiDatabase,
  FiTool,
  FiMail,
  FiAward,
  FiUsers,
  FiExternalLink,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";
import { SiLeetcode, SiGeeksforgeeks, SiCodeforces } from "react-icons/si";
import { HiOutlineRocketLaunch, HiOutlineTrophy } from "react-icons/hi2";

/** Name → react-icons component map, so data files stay free of JSX. */
const icons = {
  code: FiCode,
  layout: FiLayout,
  server: FiServer,
  database: FiDatabase,
  tools: FiTool,
  mail: FiMail,
  github: FiGithub,
  linkedin: FiLinkedin,
  leetcode: SiLeetcode,
  gfg: SiGeeksforgeeks,
  codeforces: SiCodeforces,
  trophy: HiOutlineTrophy,
  rocket: HiOutlineRocketLaunch,
  certificate: FiAward,
  users: FiUsers,
  link: FiExternalLink,
};

export default function Icon({ name, className = "", size = 20 }) {
  const Component = icons[name] ?? FiCode;
  return <Component className={className} size={size} aria-hidden="true" />;
}