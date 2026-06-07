import Router, { useRouter } from "next/router";
import { useEffect } from "react";

//Redirect to /c/[id]
function CertificatePage() {
  const router = useRouter();
  const { id } = router.query;
  useEffect(() => {
    if (id) {
    Router.push("/c/" + id);
    }
  });
  //Return loading page
  return (
    <div className="spinner-grow text-primary" role="status">
      <span className="sr-only">Loading...</span>
    </div>
  );
}
export default CertificatePage;
