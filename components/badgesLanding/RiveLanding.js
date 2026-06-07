import React from "react";
import styles from '../../styles/Badges.module.sass';
import Rive, { Layout, Fit, Alignment } from '@rive-app/react-canvas';

const RiveLanding = () => (
  <Rive
    className={styles.riveLanding}
    src="/images/badge_landing.riv"
    layout={new Layout({ fit: Fit.Contain, alignment: Alignment.TopCenter })}
  />
);
export default RiveLanding;

