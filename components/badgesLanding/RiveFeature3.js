import React from "react";
import styles from '../../styles/Badges.module.sass';
import Rive, { Layout, Fit, Alignment } from '@rive-app/react-canvas';

const RiveFeature1 = () => (
  <Rive
    className={styles.riveFirst}
    src="/images/open_badges.riv"
    layout={new Layout({ fit: Fit.Cover, alignment: Alignment.Center })}
  />
);
export default RiveFeature1;

