import { NextPage } from "next";
import HeaderLanding from "../../components/header/landing/HeaderLanding";
import FooterSeven from "../../components/footer/FooterSeven";
import styles from "../../styles/Stories.module.sass";
import CopyRightFive from "@/components/footer/CopyRightFive";

const DataProtectionAgreement: NextPage = () => {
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
            <h1 className={styles.landingH1}>Data Protection Agreement</h1>
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-16">
        <p className="text-center text-gray-600 mb-8">
          Version 1.1 | Effective Date: November 11, 2024
        </p>

        <div className="prose prose-lg max-w-none">
          <p className="mb-8">
            This Data Protection Agreement ("DPA") is incorporated into the
            Service Agreement between Devsquirrel Technologies Private Limited
            ("Certopus") and Client, or other agreement between Client and
            Certopus governing use of the Services (the "Agreement") when
            Personal Data is transferred between Certopus and Client. Unless
            otherwise defined in this DPA or in the Agreement, all capitalized
            terms used in this DPA will have the meanings given to them in the
            Agreement. In the event of conflict of terms then this DPA shall
            prevail.
          </p>

          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Definitions</h2>
          <ol className="list-[lower-alpha] pl-6 space-y-2">
            <li>
              "Applicable Data Protection Laws" means all state and national
              data protection, privacy and data security laws applicable to the
              processing of personal data, including but not limited to, GDPR;
              the United Kingdom Data Protection Act 2018 ("UK GDPR"); the Swiss
              Federal Act on Data Protection Act ("FADP"); the California
              Consumer Privacy Act of 2018, Cal. Civ. Code § 1798.100-.199
              ("CCPA"); or Family Educational Rights and Privacy Act ("FERPA").
            </li>
            <li>
              "Connected User" means a User that has consented to share their
              Connected User Data with Client.
            </li>
            <li>
              "Connected User Data" means the information, including but not
              limited to Personal Data, from a Connected User's Certopus account
              that the Connected User consents to share with Client.
            </li>
            <li>
              "Controller" means the entity which determines the purposes and
              means of the Processing of Personal Data.
            </li>
            <li>
              "Information Security Standards" means the security standards available at https://certopus.com/legal/ise
            </li>
            <li>
              "User Data" means the data of a User that is processed by Certopus
              pursuant to an agreement between Certopus and that User.
            </li>
            <li>"EEA" means the European Economic Area.</li>
            <li>
              "GDPR" means Regulation 2016/679 of the European Parliament and of
              the Council of 27 April 2016.
            </li>
            <li>"Processing" has the meaning given to it in the GDPR.</li>
            <li>
              "Processor" means the entity which processes Personal Data on
              behalf of the Controller.
            </li>
            <li>
              "Security Incident" means the accidental or unlawful destruction,
              loss, alteration, unauthorized disclosure of, or access to, Client
              Data.
            </li>
          </ol>

          <h2 className="text-2xl font-semibold mt-12 mb-4">
            2. Data Processing
          </h2>
          <ol className="list-[lower-alpha] pl-6 space-y-4">
            <li>
              <span className="font-medium">Scope and Roles.</span> This DPA
              applies when Personal Data is transferred between Certopus and
              Client. The Parties agree that the status of each Party as a
              Controller, or Processor, is a question of fact determined under
              Applicable Data Protection Laws.
            </li>

            <li>
              <span className="font-medium">
                Compliance with Applicable Data Protection Laws.
              </span>{" "}
              The Parties represent that (a) the Connected User Data shall be
              lawfully collected and transferred in accordance with Applicable
              Data Protection Laws; and (b) the Parties have, and shall
              maintain, the systems and processes in place to ensure compliance
              with the terms of the Agreement.
            </li>

            <li>
              <span className="font-medium">
                Cooperation between the Parties.
              </span>{" "}
              The Parties will assist each other to comply with requests or
              complaints of data subjects or supervisory authorities regarding
              compliance with Applicable Data Protection Laws with regard to
              Connected User Data. The Parties will notify each other of any
              requests, enquiries, monitoring activities and similar measures
              undertaken by supervisory authorities regarding the handling of
              Personal Data under this DPA.
            </li>

            <li>
              <span className="font-medium">
                California Consumer Privacy Act ("CCPA").
              </span>{" "}
              To the extent that the CCPA is applicable, the parties acknowledge
              and agree that where Certopus is a processor, Certopus shall also
              be considered a service provider for the purposes of the CCPA.
              Certopus certifies that it understands the rules, restrictions,
              requirements and definitions of the CCPA and agrees to refrain
              from taking any action that would cause any transfers of Personal
              Data to qualify as a sale of Personal Data under the CCPA.
              Certopus shall not sell any Client Data or retain, use or disclose
              any Client Data except as necessary for the specific purpose of
              performing the services.
            </li>

            <li>
              <span className="font-medium">
                Family Educational Rights and Privacy Act ("FERPA").
              </span>{" "}
              To the extent FERPA is applicable, Certopus will implement
              safeguards that: (a) ensure the security and confidentiality of
              Client Data; (b) protect against any anticipated threats or
              hazards to the security or integrity of such information; and (c)
              protect against unauthorized access to or use of such information.
            </li>

            <li>
              <span className="font-medium">Details of Data Processing.</span>
              <ol className="list-[lower-roman] pl-6 space-y-2 mt-2">
                <li>
                  Subject matter: The subject matter of the data processing
                  under this DPA is personally identifiable Client Data or
                  Connected User Data.
                </li>
                <li>
                  Duration: As between Certopus and Client, the duration of the
                  data processing under this DPA is for the Term of the
                  Agreement.
                </li>
                <li>
                  Purpose: The purpose of the data processing under this DPA is
                  the provision of the Services.
                </li>
                <li>
                  Nature of the processing: Certopus will provide a platform for
                  Client to use the Services.
                </li>
                <li>
                  Categories of Personal Data: Client Data or Connected User
                  Data.
                </li>
                <li>
                  Categories of data subjects: The data subjects may include
                  Users or Client's customers, employees, and end-users.
                </li>
                <li>
                  Location: Client agrees that Certopus shall be entitled to
                  transfer and process Client Data within the European Economic
                  Area and the Republic of India
                </li>
              </ol>
            </li>

            <li>
              <span className="font-medium">Storage and Pseudonymization.</span>{" "}
              The Parties acknowledge that Certopus stores Personal Data in the
              Approved Data Storage Geographies, and the storage by Certopus of
              Personal Data in the Republic of India shall not be deemed a
              violation of this Section or create a right of action under this
              Agreement. Some Services require processing and analysis of
              Personal Data by Certopus Affiliates. Such data will be
              pseudonymized and encrypted in transit and at rest during any such
              processing.
            </li>
          </ol>

          <h2 className="text-2xl font-semibold mt-12 mb-4">
            3. Security Measures
          </h2>
          <p>
            Certopus shall implement appropriate technical and organizational
            measures to ensure security of Personal Data, including:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Data encryption at rest and in transit</li>
            <li>Access controls and authentication</li>
            <li>Regular security testing</li>
            <li>Incident response procedures</li>
            <li>Business continuity measures</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-12 mb-4">
            4. Client Instructions
          </h2>
          <p className="mb-4">
            The parties agree that this DPA and the Agreement constitute
            Client's documented instructions regarding Certopus's processing of
            Client Data ("Documented Instructions"). Certopus will process
            Client Data only in accordance with Documented Instructions. Client
            shall obtain all consents required by any Applicable Data Protection
            Law from Users for Certopus to lawfully store, transfer, and process
            Personal Data provided by Client to Certopus pursuant to the
            Agreement.
          </p>
          <p className="mb-4">
            Additional instructions outside the scope of the Documented
            Instructions (if any) require prior written agreement between
            Certopus and Client, including agreement on any additional fees
            payable by Client to Certopus for carrying out such instructions.
            Client is entitled to terminate this DPA and the Agreement if
            Certopus declines to follow instructions requested by Client that
            are outside the scope of, or changed from, those given or agreed to
            be given in this DPA.
          </p>

          <h2 className="text-2xl font-semibold mt-12 mb-4">
            5. Government Request for Client Data
          </h2>
          <p className="mb-4">
            If a governmental body sends Certopus a demand for Client Data,
            Certopus will attempt to redirect the governmental body to request
            that data directly from Client. As part of this effort, Certopus may
            provide Client's basic contact information to the government body.
            If compelled to disclose Client Data to a government body, then
            Certopus will give Client reasonable notice of the demand to allow
            Client to seek a protective order or other appropriate remedy unless
            Certopus is legally prohibited from doing so.
          </p>

          <h2 className="text-2xl font-semibold mt-12 mb-4">
            6. Confidentiality Obligations of Certopus Personnel
          </h2>
          <p className="mb-4">
            Certopus restricts its personnel from processing Client Data without
            authorization by Certopus. Certopus shall impose appropriate
            contractual obligations upon its personnel, including relevant
            obligations regarding confidentiality, data protection and data
            security.
          </p>

          <h2 className="text-2xl font-semibold mt-12 mb-4">
            7. Security of Data Processing
          </h2>
          <p className="mb-4">
            Certopus has implemented and will maintain the technical and
            organizational measures for the Services as described in the
            Information Security Standards.
          </p>

          <h2 className="text-2xl font-semibold mt-12 mb-4">
            8. Sub-processing
          </h2>
          <ol className="list-[lower-alpha] pl-6 space-y-4">
            <li>
              <span className="font-medium">Authorized Sub-processors.</span>{" "}
              Client agrees that Certopus may use sub-processors to fulfill its
              contractual obligations under this DPA or to provide certain
              services on its behalf. If Client reasonably objects to a new
              sub-processor and such objection cannot be satisfactorily resolved
              within a reasonable time, Client may terminate this Agreement
              without penalty upon 30 days' written notice to Certopus.
            </li>

            <li>
              <span className="font-medium">Sub-processor Obligations.</span>{" "}
              Where Certopus authorizes any sub-processor:
              <ol className="list-[lower-roman] pl-6 space-y-2 mt-2">
                <li>
                  Certopus will restrict the sub-processor's access to Client
                  Data only to what is necessary;
                </li>
                <li>
                  Certopus will enter into a written agreement with the
                  sub-processor with equivalent obligations;
                </li>
                <li>
                  Certopus will remain responsible for its compliance with the
                  obligations of this DPA.
                </li>
              </ol>
            </li>
          </ol>

          <h2 className="text-2xl font-semibold mt-12 mb-4">
            9. Data Subject Requests
          </h2>
          <p className="mb-4">
            Should a data subject contact Certopus with regard to correction or
            deletion of Client Data, Certopus will direct such data subject to
            Client.
          </p>

          <h2 className="text-2xl font-semibold mt-12 mb-4">
            10. Security Breach Notification
          </h2>
          <ol className="list-[lower-alpha] pl-6 space-y-4">
            <li>
              <span className="font-medium">Security Incident.</span> Certopus
              will:
              <ol className="list-[lower-roman] pl-6 space-y-2 mt-2">
                <li>
                  Notify Client of a Security Incident without undue delay;
                </li>
                <li>Investigate the Security Incident;</li>
                <li>Provide Client with a summary;</li>
                <li>
                  Take reasonable steps to mitigate effects and prevent
                  recurrence.
                </li>
              </ol>
            </li>

            <li>
              <span className="font-medium">Certopus Assistance.</span> Certopus
              will include relevant information about the Security Incident in
              notifications, considering service nature and confidentiality
              restrictions.
            </li>

            <li>
              <span className="font-medium">Client Obligations.</span> Where a
              controller-to-controller relationship exists, Client shall notify
              Certopus without undue delay of any personal data breach requiring
              notification to authorities.
            </li>
          </ol>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <FooterSeven />
        <CopyRightFive />
      </div>
    </div>
  );
};

export default DataProtectionAgreement;
