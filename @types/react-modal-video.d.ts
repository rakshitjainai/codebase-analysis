declare module "react-modal-video" {
  import * as React from "react";

  export interface ModalVideoProps {
    channel: "youtube" | "vimeo" | "custom";
    isOpen: boolean;
    videoId: string;
    onClose: () => void;
  }

  const ModalVideo: React.ComponentType<ModalVideoProps>;

  export default ModalVideo;
}
