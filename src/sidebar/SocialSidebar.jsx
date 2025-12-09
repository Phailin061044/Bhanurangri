"use client";
import React from "react";

import styles from "./SocialSidebar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";

const SocialSidebar = () => {
  return (
    <nav className={styles.socialSidebar}>
      <ul>
        <li className={styles.facebook}>
          <a
            href="https://www.facebook.com/profile.php?id=100057386652838&locale=th_TH"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Facebook</span>
            <div className={styles.iconWrapper}>
              <div className={styles.icon}>
                <FontAwesomeIcon icon={faFacebookF} style={{ width: "50px" }} />
              </div>
            </div>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default SocialSidebar;
