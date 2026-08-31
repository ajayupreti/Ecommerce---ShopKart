// A template re-mounts on every navigation, replaying its enter animation
// each time the route changes.
export default function Template({ children }) {
  return <div className="page-enter">{children}</div>;
}
