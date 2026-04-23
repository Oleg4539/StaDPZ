import Modal from "./Modal";

export default {
  title: "Components/Modal",
  component: Modal,
  argTypes: {
    isOpen: { control: "boolean" },
  },
};

export const Open = {
  args: {
    isOpen: true,
    children: "This is an open modal window.",
  },
};

export const Closed = {
  args: {
    isOpen: false,
    children: "This modal is closed.",
  },
};

export const WithCustomText = {
  args: {
    isOpen: true,
    children: "Game completed successfully!",
  },
};