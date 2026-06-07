import { NextPage } from "next";
import HeaderLanding from "../../components/header/landing/HeaderLanding";
import FooterSeven from "../../components/footer/FooterSeven";
import styles from "../../styles/Stories.module.sass";
import CopyRightFive from "@/components/footer/CopyRightFive";

const InformationSecurityExhibit: NextPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeaderLanding />
      <div
        className={styles.heroCard + " mt-28 " + styles.cardSoftShadow}
        style={
          {
            "--soft-shadow-color": "#2598FE",
          } as React.CSSProperties
        }
      >
        <div
          className={styles.rotateClockwise}
          style={{
            placeContent: "center",
            placeItems: "center",
            width: "100%",
            height: "150%",
            position: "absolute",
            zIndex: "5",
          }}
        />
        <div
          style={{
            backdropFilter: "blur(150px)",
            WebkitBackdropFilter: "blur(150px)",
            width: "100%",
            height: "100%",
            position: "absolute",
            zIndex: "10",
          }}
        ></div>
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            backgroundImage:
              "url(https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png)",
            opacity: "0.1",
            backgroundSize: "64px",
            backgroundRepeat: "repeat",
            zIndex: "12",
          }}
        ></div>
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            zIndex: "15",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <img
              style={{
                height: "35px",
              }}
              src="/images/logo/certopus_white.svg"
              alt="Certopus Logo"
            />
          </div>
          <div className={styles.container}>
            <h1 className={styles.landingH1}>Information Security Exhibit</h1>
          </div>
        </div>
      </div>

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-lg">
            <div className="bg-gray-50 p-4 rounded-lg mb-8 text-center">
              <p className="text-sm text-gray-600">
                Version 1.1
                <br />
                Effective Date: November 11, 2024
              </p>
            </div>

            <div className="space-y-6">
              <p>
                These terms supplement the Data Processing Agreement ("DPA")
                between Devsquirrel Technologies Private Limited ("Certopus")
                and Client. Capitalized terms not otherwise defined in this
                document have the meanings assigned to them in the DPA.
              </p>

              <p>
                Certopus has agreed to employ appropriate technical and
                organizational measures to protect against unauthorized or
                unlawful processing of Client Data and against accidental loss
                or destruction of, or damage to, Client Data. Certopus's
                Information Security Program shall include specific security
                requirements for its personnel and all subcontractors, agents
                who have access to Client Data ("Data Personnel"). Certopus's
                security requirements shall cover the below areas:
              </p>

              <div className="space-y-8">
                <section>
                  <h2 className="text-xl font-semibold">
                    1. Information Security Policies and Standards
                  </h2>
                  <p>
                    Certopus will maintain information security policies,
                    standards and procedures. These shall be kept up to date and
                    revised whenever relevant changes are made to the
                    information systems that use or store Client Data. These
                    policies shall be designed to:
                  </p>
                  <ol className="list-[lower-alpha] pl-6 space-y-2">
                    <li>
                      Prevent unauthorized persons from gaining physical access
                      to Client Data;
                    </li>
                    <li>
                      Prevent Client Data from being used without authorization;
                    </li>
                    <li>
                      Ensure that Data Personnel gain access only to such Client
                      Data as they are entitled to access;
                    </li>
                    <li>
                      Ensure that Client Data cannot be read, copied, modified
                      or deleted without authorization during transmission;
                    </li>
                    <li>Ensure the establishment of an audit trail;</li>
                    <li>
                      Ensure that Client Data is processed solely in accordance
                      with Client's Instructions;
                    </li>
                    <li>
                      Ensure that Client Data is protected against accidental
                      destruction or loss;
                    </li>
                    <li>
                      Ensure that Client Data collected for different purposes
                      can be processed separately;
                    </li>
                    <li>Ensure proper data segregation between customers;</li>
                    <li>Maintain secure software development lifecycle;</li>
                    <li>Implement comprehensive vulnerability management.</li>
                  </ol>
                </section>

                <section>
                  <h2 className="text-xl font-semibold">
                    2. Physical Security
                  </h2>
                  <p>
                    Certopus services are hosted in secure data centers (AWS) with:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>24/7 physical security</li>
                    <li>Biometric access controls</li>
                    <li>Environmental controls</li>
                    <li>Redundant power systems</li>
                    <li>Regular security audits</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold">3. Organizational Security</h2>
                  <p>Certopus maintains information security policies and procedures addressing:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Data Disposal: Secure media disposal procedures</li>
                    <li>Data Minimization: Controls for data leaving premises</li>
                    <li>Data Classification: Asset classification policies</li>
                    <li>Incident Response: Formal security incident procedures</li>
                    <li>Encryption: Industry standard encryption (AES-256)</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold">4. Network Security</h2>
                  <p>Certopus services utilize:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Industry-standard firewalls</li>
                    <li>Intrusion detection systems</li>
                    <li>Regular vulnerability scanning</li>
                    <li>Secure VPN access</li>
                    <li>24/7 network monitoring</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold">5. Access Control</h2>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Strict access governance for Client Data</li>
                    <li>Authorized staff-only access management</li>
                    <li>Role-based access control</li>
                    <li>Unique user IDs for all personnel</li>
                    <li>Least privilege principle implementation</li>
                    <li>Multi-factor authentication</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold">6. Virus and Malware Controls</h2>
                  <p>Certopus protects Client Data through:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Advanced anti-virus protection</li>
                    <li>Regular malware scanning</li>
                    <li>Automated patch management</li>
                    <li>Real-time threat detection</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold">7. Personnel</h2>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Comprehensive security awareness training</li>
                    <li>Clear role definitions and responsibilities</li>
                    <li>Background checks for Data Personnel</li>
                    <li>Strict security policy compliance</li>
                    <li>Regular security training updates</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-semibold">8. Business Continuity</h2>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Disaster recovery planning</li>
                    <li>Regular backup procedures</li>
                    <li>Business continuity testing</li>
                    <li>Incident response procedures</li>
                    <li>Regular plan updates and reviews</li>
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
              {/* Footer */}
      <div className="max-w-7xl mx-auto px-6">
        {" "}
        <FooterSeven />
        <CopyRightFive />
      </div>
    </div>
  );
};

export default InformationSecurityExhibit;
