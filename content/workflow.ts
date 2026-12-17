export type WorkflowStep = {
  title: string;
  body: string;
  /** What the example comment looks like after this step. */
  state: "project" | "review" | "pinned" | "replies" | "progress" | "done";
};

export const workflow: WorkflowStep[] = [
  {
    title: "Create a project",
    body: "Add a live website, web app, mobile app, image or PDF.",
    state: "project",
  },
  {
    title: "Share the review",
    body: "Invite reviewers with zero client sign-up—on live pages, app builds or design files.",
    state: "review",
  },
  {
    title: "Add comments",
    body: "Place a pin on the exact spot and write what needs to change.",
    state: "pinned",
  },
  {
    title: "Collaborate",
    body: "Reply, add internal notes for your team, and share selected comments with the client.",
    state: "replies",
  },
  {
    title: "Manage feedback",
    body: "Move comments across the Review Board as work happens.",
    state: "progress",
  },
  {
    title: "Resolve",
    body: "Mark it done. The comment and its history stay on record.",
    state: "done",
  },
];
