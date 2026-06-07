import { useState, useEffect } from "react";

const IpfsComponent = () => {
  const [id, setId] = useState(null);
  const [ipfs, setIpfs] = useState(null);
  const [version, setVersion] = useState(null);
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    const init = async () => {
      if (ipfs) return;

      const node = await window.IpfsCore.create();
      window.ipfs = node;

      const nodeId = await node.id();
      const nodeVersion = await node.version();
      const nodeIsOnline = node.isOnline();

      setIpfs(node);
      setId(nodeId.id);
      setVersion(nodeVersion.version);
      setIsOnline(nodeIsOnline);
    };

    init();
  }, [ipfs]);

  if (!ipfs) {
    return <div></div>;
  }

  return (
    <div>
      {/* <p data-test="id">ID: {id}</p>
      <p data-test="version">Version: {version}</p>
      <p data-test="status">Status: {isOnline ? 'Online' : 'Offline'}</p> */}
    </div>
  );
};

export default IpfsComponent;
