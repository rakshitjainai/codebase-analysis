import React from "react";
import styles from '../../styles/Badges.module.sass';
import Rive, { Layout, Fit, Alignment } from '@rive-app/react-canvas';

const RiveFeature2 = () => (
  <Rive
    className={styles.riveFirst}
    src="/images/whitelabel.riv"
    layout={new Layout({ fit: Fit.Cover, alignment: Alignment.Center })}
  />
);
export default RiveFeature2;

