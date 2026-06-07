import React, { useEffect } from "react";
import styles from "../../styles/Pathways.module.sass";
import { useRouter } from "next/router";

// [{"name":"Sem - 1","description":"My description","type":"stage","mandatoryIds":["1f9481b0-1e2a-11ee-9f52-138a9f7787fb","4831dfd0-1e27-11ee-9f52-138a9f7787fb"],"stages":[{"title":"Micro Economics","categoryId":"1f9481b0-1e2a-11ee-9f52-138a9f7787fb","certificateId":"d3b83afa964645e7a2b3041939469bb7","status":"completed","description":"","primary":1,"type":"badge","required":true},{"title":"Management Concepts & Practices","categoryId":"4831dfd0-1e27-11ee-9f52-138a9f7787fb","certificateId":"9ce008b94dc541fa8d8115f7ce3122e7","status":"completed","description":"","primary":1,"type":"badge","required":true},{"title":"Business Mathematics","categoryId":"425b6650-1e2a-11ee-9f52-138a9f7787fb","certificateId":"","status":"pending","description":"","primary":1,"type":"badge","required":false}]},{"name":"Sem - 2","description":"My description","type":"stage","mandatoryIds":["61300220-1e2a-11ee-9f52-138a9f7787fb","95f78370-1e2a-11ee-9f52-138a9f7787fb"],"stages":[{"title":"Macro Economics","categoryId":"61300220-1e2a-11ee-9f52-138a9f7787fb","certificateId":"","status":"pending","description":"","primary":1,"type":"badge","required":true},{"title":"Computer Application in Business","categoryId":"810d0d40-1e2a-11ee-9f52-138a9f7787fb","certificateId":"","status":"pending","description":"","primary":1,"type":"badge","required":false},{"title":"Business Enviornment","categoryId":"95f78370-1e2a-11ee-9f52-138a9f7787fb","certificateId":"","status":"pending","description":"","primary":1,"type":"badge","required":true}]},{"name":"MBA - Year 1","description":"My description","type":"final","mandatoryIds":[],"stages":[{"title":"MBA - Year 1","categoryId":"5ade5010-1e2b-11ee-9f52-138a9f7787fb","certificateId":"","status":"pending","description":"","primary":0,"type":"both","required":false}]}]

const bucketUrl = process.env.NEXT_PUBLIC_BUCKET;
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const cdnUrl = bucketUrl.includes("certopus.")
  ? "https://d1zpw5mq5bnzyn.cloudfront.net/"
  : bucketUrl;

function PathwaysLayout({ data, org, recipient, isGenerating }) {
  const [showModal, setShowModal] = React.useState(true);
  const baseColor = "#" + (org?.color?.substring(2) || "ff6e30");
  const finalStage = data.filter((stage) => stage.type === "final");
  let finalSubStage;
  if (finalStage[0]?.stages[0]) {
    finalSubStage = finalStage[0]?.stages[0];
  }
  data = data.filter((stage) => stage.type !== "final");
  useEffect(() => {
    // Set the CSS variable on :root
    document.documentElement.style.setProperty("--red-light", baseColor);
  });
  //total sub stages completed / total sub stages * 100
  const allCompletePercent = Math.round(
    (data.reduce((acc, stage) => {
      return (
        acc +
        stage.stages.filter((subStage) => subStage.status === "completed")
          .length
      );
    }, 0) /
      data.reduce((acc, stage) => {
        return acc + stage.stages.length;
      }, 0)) *
      100
  );
  if (data.length === 0) {
    // show pathways not available
    return (
      <div
        className={styles.body}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "80vh",
          "--red-light": baseColor,
        }}
      >
        <img
          src="https://ik.imagekit.io/yfetaruyc/flag-iso-color_6hMhhDxur.png?updatedAt=1689490345828"
          alt="Pathways not fount"
          style={{
            width: "200px",
            height: "200px",
          }}
        ></img>
        <div className={styles.stageTitle}>Pathway not available</div>
      </div>
    );
  }
  return (
    <div className={styles.body}>
      {/* background blur */}
      <div
        className={showModal ? styles.showInMobile : ""}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          minHeight: "80vh",
          backgroundColor: baseColor + "10",
          backdropFilter: "blur(10px)",
          zIndex: "100",
          display: showModal ? "flex" : "none",
        }}
      ></div>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "nowrap",
        }}
      >
        <div className={styles.scrollRow}>
          {data.map((stage, index) => (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginRight: "30px",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: index === data.length - 1 ? "55px" : "30px",
                  height: "2px",
                  backgroundColor: baseColor,
                  top: "50px",
                  right: index === data.length - 1 ? "-55px" : "-30px",
                }}
              >
                <div
                  style={{
                    borderRadius: "50%",
                    width: "10px",
                    height: "10px",
                    backgroundColor: baseColor,
                    position: "absolute",
                    zIndex: "10",
                    top: "-4px",
                    right: "-5px",
                  }}
                ></div>
              </div>
              <StageCard stage={stage} org={org} baseColor={baseColor} />
            </div>
          ))}
        </div>
        <div
          className={styles.finalStage}
          onClick={() => setShowModal(!showModal)}
          style={{
            left: showModal ? "0px" : "90%",
            border: showModal ? "none" : "1px solid " + baseColor,
          }}
        >
          <div className={styles.stageFinalGreyBox}>
            <div
              className={styles.stageTitle + " " + styles.showInMobile}
              style={{
                position: "absolute",
                bottom: "6px",
                transform: "translateX(-50%)",
                left: "50%",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                zIndex: "1000",
                fontSize: "12px",
              }}
            >
              Tap to view full pathway
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {org.logo !== "" && (
                <a href={org.website || "https://certopus.com"}>
                  <img
                    style={{ height: "40px", marginBottom: "16px" }}
                    src={org.logo}
                    alt="organisation"
                  ></img>
                </a>
              )}
            </div>
            <h4
              className={styles.stageTitle}
              style={{
                fontSize: "16px",
                textAlign: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {org.name}
              {org.status === "verified" ? (
                <img
                  className="ml-1 d-inline"
                  src="/images/icon/verification-badge.svg"
                  alt="verified tag"
                  title="Verified Certificate Issuer"
                  toggle="tooltip"
                />
              ) : (
                <img
                  className="ml-1 d-inline"
                  width={16}
                  height={16}
                  src="https://i.ibb.co/QcRXTLm/icons8-error.gif"
                  alt="verified tag"
                  title="Caution: This certificate issuer is not verified"
                  toggle="tooltip"
                />
              )}
            </h4>
          </div>

          <div
            className="row flex-nowrap align-items-center"
            style={{
              lineHeight: "1.2rem",
              margin: "0",
            }}
          >
            <div
              style={{
                height: "80px",
                width: "80px",
                marginTop: "20px",
                marginRight: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                backgroundColor: baseColor,
                border: "2px solid white",
                boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
              }}
            >
              {recipient?.photo ? (
                <img
                  src={recipient?.photo}
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                    height: "78px",
                    width: "78px",
                  }}
                ></img>
              ) : (
                <img
                  src={`https://api.dicebear.com/7.x/initials/svg?seed=${
                    recipient?.name || "UN"
                  }`}
                  style={{
                    borderRadius: "50%",
                    objectFit: "cover",
                    height: "78px",
                    width: "78px",
                  }}
                ></img>
              )}
            </div>
            {recipient && (
              <div
                style={{
                  marginTop: "20px",
                }}
              >
                <div className={styles.stageSubTitle}>
                  {finalStage[0]?.name ?? "Pathway Certificate"}
                </div>
                <div className={styles.stageTitle}>{recipient.name}</div>
                <a href={"/wallet/" + recipient.walletId}>
                  <span
                    className={styles.stageSubTitle}
                    style={{ fontSize: "12px" }}
                  >
                    {"Credential Wallet"}
                  </span>
                </a>
              </div>
            )}
          </div>
          <p
            style={{
              padding: "20px 8px",
              fontSize: "14px",
              fontWeight: "400",
              color: "#2C353D",
              lineHeight: "16px",
              textOverflow: "ellipsis",
            }}
          >
            {finalStage[0]?.description ?? "Certificate Description"}
          </p>
          <div
            style={{
              padding: "0px 8px",
              minHeight: "60px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "row",
              }}
            >
              <h5 className={styles.stageTitle}>Progress</h5>
              <h5 className={styles.stageTitle}>
                {allCompletePercent.toFixed(0)}%
              </h5>
            </div>
            {/* add a progress bar here */}
            <div
              className="progress"
              style={{
                height: "6px",
                borderRadius: "4px",
                backgroundColor: "#e5e5e5",
                marginTop: "8px",
              }}
            >
              <div
                className="progress-bar"
                role="progressbar"
                style={{
                  width: `${allCompletePercent}%`,
                  backgroundColor: baseColor,
                }}
                aria-valuenow={allCompletePercent.toString()}
                aria-valuemin="0"
                aria-valuemax="100"
              ></div>
            </div>
          </div>
          <div
            className={styles.stageFinalGreyBox}
            style={{
              alignItems: "center",
              justifyContent: "center",
              position: "relative",

              minHeight: "250px",
            }}
          >
            {finalSubStage?.certificateId ? (
              <a href={"/c/" + finalSubStage.certificateId}>
                {finalSubStage.type !== "badge" && (
                  <img
                    src={
                      cdnUrl + "images/" + finalSubStage.certificateId + ".jpeg"
                    }
                    alt="CertificateImage"
                    style={{
                      objectFit: "contain",
                      width: "250px",
                      height: "250px",
                      borderRadius: "6px",
                    }}
                  />
                )}
                {finalSubStage.type !== "certificate" && (
                  <img
                    src={
                      baseUrl +
                      "obi/generate_baked_badge/" +
                      finalSubStage.certificateId
                    }
                    alt="CertificateImage"
                    style={{
                      objectFit: "contain",
                      width: finalSubStage.type === "both" ? "80px" : "250px",
                      height: finalSubStage.type === "both" ? "80px" : "250px",
                      position:
                        finalSubStage.type === "both" ? "absolute" : "relative",
                      // right: finalSubStage.type === "both" ? "40%" : null,
                      bottom: finalSubStage.type === "both" ? "10%" : null,
                    }}
                  />
                )}
              </a>
            ) : isGenerating ? (
              <p>
                Congratulations on completing the pathway!🎉 <br />
                Your credential will be generated shortly. Please refresh the
                page in a few seconds.
              </p>
            ) : (
              <img
                width="200px"
                src="https://ik.imagekit.io/yfetaruyc/holder_qVdk0YnSE.svg"
              ></img>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PathwaysLayout;

function StageCard({ stage, org, baseColor }) {
  const completePercentage =
    (stage.stages.reduce(
      (acc, subStage) => acc + (subStage.status === "completed" ? 1 : 0),
      0
    ) /
      stage.stages.length) *
    100;
  return (
    <div className={styles.stageCard}>
      <div className={styles.stageheader}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexDirection: "row",
          }}
        >
          <h5 className={styles.stageTitle}>{stage.name}</h5>
          <h5 className={styles.stageTitle}>
            {completePercentage.toFixed(0)}%
          </h5>
        </div>
        <p className={styles.stageSubTitle}>{stage.description}</p>
        {/* add a progress bar here */}
        <div
          className="progress"
          style={{
            height: "8px",
            borderRadius: "4px",
            backgroundColor: "#e5e5e5",
          }}
        >
          <div
            className="progress-bar"
            role="progressbar"
            style={{
              width: `${completePercentage}%`,
              backgroundColor: baseColor,
            }}
            aria-valuenow={completePercentage.toString()}
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>
      </div>
      {/* sub stages */}
      <div>
        {stage.stages.map((subStage, index) => (
          <SubStageCard
            subStage={subStage}
            baseColor={baseColor}
            org={org}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

function SubStageCard({ subStage, org, baseColor, index }) {
  const router = useRouter();
  return (
    <div
      onClick={() => {
        router.push(
          subStage.certificateId
            ? `/c/${subStage.certificateId}`
            : subStage.cta || org.website || ""
        );
      }}
      className={styles.subStageCard}
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "flex-start",
        padding: "12px",
        maxHeight: "calc(120px + 24px)", // Image height + padding
        justifyContent: "space-between",
        position: "relative",
      }}
    >
      {/* Image Section */}
      <div
        className={styles.subStageLeading}
        style={{
          backgroundColor: baseColor + "10",
        }}
      >
        {subStage.type !== "badge" && subStage.primary === 0 && (
          <img
            src={
              subStage.certificateId
                ? cdnUrl + "images/" + subStage.certificateId + ".jpeg"
                : "https://ik.imagekit.io/yfetaruyc/holder_qVdk0YnSE.svg"
            }
            alt="CertificateImage"
            style={{
              objectFit: "contain",
              width: "230px",
              height: "120px",
              borderRadius: "6px",
            }}
          />
        )}
        {subStage.type !== "certificate" && subStage.primary === 1 && (
          <img
            src={
              subStage.certificateId
                ? baseUrl + "obi/generate_baked_badge/" + subStage.certificateId
                : "https://ik.imagekit.io/yfetaruyc/holder_qVdk0YnSE.svg"
            }
            alt="BadgeImage"
            style={{
              objectFit: "contain",
              width: "100px",
              height: "100px",
              borderRadius: "6px",
            }}
          />
        )}
      </div>

      {/* Content Section */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          paddingLeft: "12px",
          paddingTop: "12px", // Add top padding to align the title
        }}
      >
        {/* Title beside the image */}
        <h5 className={styles.stageTitle} style={{ margin: "0 12px 0 6px" }}>
          {subStage.title}
        </h5>
        <p className={styles.stageSubTitle}>{subStage.description}</p>
      </div>

      {/* Buttons Section at Bottom Right */}
      <div
        style={{
          position: "absolute",
          bottom: "12px", // Padding from the bottom
          right: "12px", // Padding from the right
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: "8px", // Space between the badges
        }}
      >
        {/* REQUIRED Badge */}
        {subStage.required && (
          <div
            className={styles.badgePill}
            style={{
              color: baseColor,
              border: "0.5px solid " + baseColor,
            }}
          >
            REQUIRED
          </div>
        )}

        {/* ACHIEVED Badge */}
        {subStage.status === "completed" && (
          <div
            className={styles.badgePill}
            style={{
              color: "#3394FF",
              border: "0.5px solid #3394FF",
            }}
          >
            ACHIEVED
            <img
              className="ml-1 d-inline"
              width="12"
              height="12"
              src="/images/icon/verification-badge.svg"
              alt="achieved tag"
            />
          </div>
        )}

        {/* OPEN/EARN Button */}
        <a
          href={
            subStage.certificateId
              ? `/c/${subStage.certificateId}`
              : subStage.cta || org.website || ""
          }
        >
          <div
            className={styles.badgePill}
            style={{
              color: "#231F20",
              border: "0.5px solid #231F20",
            }}
          >
            {subStage.certificateId ? "OPEN" : "EARN"}
            <img
              className="ml-1 d-inline"
              width="12"
              height="12"
              src="https://img.icons8.com/fluency-systems-filled/48/share-rounded.png"
              alt="share-rounded"
            />
          </div>
        </a>
        {/* Required mark */}
        {/* {subStage.required && (
          <img
            src="https://img.icons8.com/arcade/64/sparkling.png"
            alt="Required"
            style={{
              width: "20px",
              height: "20px",
            }}
          />
        )} */}
      </div>
    </div>
  );
}
