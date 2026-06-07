import React from 'react'
import styles from "../../styles/Sample.module.sass";

function SampleImage(props) {
  return (
    <div
    className={styles.container}
    style={{
      border: "10px solid #FBFBFB",
      borderRadius: "12px",
      boxShadow: "0px 0px 31px rgba(116, 115, 128, 0.2)",
      marginTop:"30px",
    }}
  >
    <img
      className={styles.image}
      src={`/images/certiSamples/${props.number}.png`}
      alt="imageCerti"
    />
    <div className={styles.middle} style={{	background: "linear-gradient(0deg, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5))"
,width:"100%",height:"100%"}}>
    <button className={styles.middle} style={{color:"white"}}>
      <div className={styles.text} style={{borderRadius:"10px", background: "rgba(0, 0, 0, 0.5)",backdropFilter: "blur(10px)",display:"flex",alignItems:"center",justifyContent:"center"}}>
      <img style={{width:"15px",height:"15px",marginRight:"5px"}} src="/images/certiSamples/preview.png" alt="PreviewEye" />
        Preview
        </div>
    </button>
    </div>
  </div>
  )
}

export default SampleImage