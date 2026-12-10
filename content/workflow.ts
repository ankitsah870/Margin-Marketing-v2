export type WorkflowStep = {
  title: string;
  body: string;
  /** What the example comment looks like after this step. */
  state: "project" | "review" | "pinned" | "replies" | "progress" | "done";
};

export const workflow: WorkflowStep[] = [
  {
    title: "Create a project",
    body: "Add a website, web app or dashboard, mobile app screens, images or PDFs.",
    state: "project",
  },
  {
    title: "Start a review",
    body: "Open the review for that kind of work.",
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
