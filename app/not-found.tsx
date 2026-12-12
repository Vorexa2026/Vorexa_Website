import { StudioIntro, StudioLink } from "@/components/studio";
export default function NotFound() {
  return <div className="studio-surface"><div className="studio-wrap studio-screen"><StudioIntro index="404 / PAGE NOT FOUND" title="This page has moved or doesn’t exist." description="Return to the studio homepage or get in touch if you need help finding something."/><StudioLink href="/" solid>Back to Vorexa</StudioLink></div></div>;
}
