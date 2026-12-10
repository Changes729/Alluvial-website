import React from "react";

import style from "./homepage.module.scss";
import { DivPic } from "../widget/DivPic";

/**
 * 首页 UI 框架（按设计稿排布，暂不填充内容）：
 * 左列上方 DivPic + Intro，左列下方 Articles / Article-List，
 * 右列为纵向通栏的 Gallery。
 */
export const AlluvialHomepage: React.FC<{}> = ({}) => {
  return (
    <div className={style["homepage"]}>
      <div className={style["homepage-main"]}>
        <div className={style["homepage-hero"]}>
          <DivPic />
          <div className={style["homepage-intro"]}>
            <div className={style["intro-line"]} />
            <div className={style["intro-line"]} />
            <div className={style["intro-line"]} />
          </div>
        </div>

        <div className={style["homepage-articles"]}>
          <h2 className={style["articles-title"]}>Articles</h2>
          <ul className={style["article-list"]}>
            <li className={style["article-item"]} />
            <li className={style["article-item"]} />
            <li className={style["article-item"]} />
            <li className={style["article-item"]} />
            <li className={style["article-item"]} />
          </ul>
        </div>
      </div>

      <aside className={style["homepage-gallery"]} />
    </div>
  );
};

export default AlluvialHomepage;
