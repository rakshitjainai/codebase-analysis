import React from "react";
import styles from '../../styles/Badges.module.sass';
import Rive, { Layout, Fit, Alignment } from '@rive-app/react-canvas';

const RiveFeature4 = () => (
  <Rive
    className={styles.riveFirst}
    src="/images/linkedin.riv"
    layout={new Layout({ fit: Fit.Cover, alignment: Alignment.Center })}
  />
);
export default RiveFeature4;

