import React, { useEffect, useState } from "react";
import Head from "next/head";
import Footer from "../components/footer/FooterSeven";
import CopyRight from "../components/footer/CopyRightThree.tsx";
import HeaderLanding from "../components/header/landing/HeaderLanding";
import Link from "next/link";

const TermsConditions: React.FC = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  if (!isClient) {
    return null; // Render nothing on the server
  }
  return (
    <div className="doc-container main-page-wrapper">
      <Head>
        <title>Terms & Conditions</title>
      </Head>
      {/* End Page SEO Content */}

      <HeaderLanding />
      {/* End Header */}

      {/* =====================================================
				Terms and Condition
			===================================================== */}
      <div className="terms_and_policy">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row text-xl">
            <div className="w-full md:w-[40%] sticky top-0 pl-4 pr-10 md:block ">
              <div className="bg-[#f2fbfd] p-[40px] px-[20px] pl-[50px] border-0 sidenav-sticky">
                <ul className="nav flex-col text-2xl space-y-2">
                  {" "}
                  {/* Added space between items */}
                  <li className="nav-item">
                    <a
                      className="nav-link active"
                      style={{ fontSize: "1.4rem" }}
                      href="#opt1"
                    >
                      Terms and Conditions
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link "
                      style={{ fontSize: "1.4rem" }}
                      href="#opt2"
                    >
                      Cookies
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link "
                      style={{ fontSize: "1.4rem" }}
                      href="#opt3"
                    >
                      License
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link "
                      style={{ fontSize: "1.4rem" }}
                      href="#opt4"
                    >
                      Hyperlinking
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link"
                      style={{ fontSize: "1.4rem" }}
                      href="#opt5"
                    >
                      Your Privacy
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link "
                      style={{ fontSize: "1.4rem" }}
                      href="#opt6"
                    >
                      Disclaimer
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link "
                      style={{ fontSize: "1.4rem" }}
                      href="#opt7"
                    >
                      Refund Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="w-3/4">
              <div className="tab-content">
                <div id="opt1">
                  <h2 className="font-bold text-xl whitespace-nowrap">
                    Terms & Conditions
                  </h2>
                  <div className="update-date">LAST UPDATED: 27/03/2022</div>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    These terms and conditions outline the rules and regulations
                    for the use of DevSquirrel Technologies Private Limited's
                    Website, located at https://certopus.com. DevSquirrel
                    Technologies Pvt. Ltd. is physically located at A 304
                    SWASTIK 42 SARGASAN GANDHINAGAR Gandhinagar GJ 382421 INDIA
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    By accessing this website we assume you accept these terms
                    and conditions. Do not continue to use Certopus if you do
                    not agree to take all of the terms and conditions stated on
                    this page.
                  </p>
                </div>
                <div id="opt2">
                  <h2 className="font-source-sans-pro-bold">Cookies</h2>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    We employ the use of cookies. By accessing Certopus, you
                    agreed to use cookies in agreement with the DevSquirrel
                    Technologies Private Limited's Privacy Policy.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    Most interactive websites use cookies to let us retrieve the
                    user’s details for each visit. Cookies are used by our
                    website to enable the functionality of certain areas to make
                    it easier for people visiting our website. Some of our
                    affiliate/advertising partners may also use cookies.
                  </p>
                </div>
                <div id="opt3">
                  <h2 className="font-source-sans-pro-bold">License</h2>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    Unless otherwise stated, DevSquirrel Technologies Private
                    Limited and/or its licensors own the intellectual property
                    rights for all material on Certopus. All intellectual
                    property rights are reserved. You may access this from
                    Certopus for your own personal use subjected to restrictions
                    set in these terms and conditions. Few of the certificate
                    templates have been downloaded with standard license and
                    have been reworked.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    You must not:
                  </p>
                  <ul className="text-customGray">
                    <li style={{ color: "#73737B" }}>
                      Republish material from Certopus
                    </li>
                    <li style={{ color: "#73737B" }}>
                      {" "}
                      Sell, rent or sub-license material from Certopus
                    </li>
                    <li style={{ color: "#73737B" }}>
                      {" "}
                      Reproduce, duplicate or copy material from Certopus
                    </li>
                    <li style={{ color: "#73737B" }}>
                      {" "}
                      Redistribute content from Certopus
                    </li>
                  </ul>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    This Agreement shall begin on the date hereof. Our Terms and
                    Conditions were created with the help of the Terms And
                    Conditions Template.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    Parts of this website offer an opportunity for users to post
                    and exchange opinions and information in certain areas of
                    the website. DevSquirrel Technologies Private Limited does
                    not filter, edit, publish or review Comments prior to their
                    presence on the website. Comments do not reflect the views
                    and opinions of DevSquirrel Technologies Private Limited,its
                    agents and/or affiliates. Comments reflect the views and
                    opinions of the person who post their views and opinions. To
                    the extent permitted by applicable laws, DevSquirrel
                    Technologies Private Limited shall not be liable for the
                    Comments or for any liability, damages or expenses caused
                    and/or suffered as a result of any use of and/or posting of
                    and/or appearance of the Comments on this website.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    DevSquirrel Technologies Private Limited reserves the right
                    to monitor all Comments and to remove any Comments which can
                    be considered inappropriate, offensive or causes breach of
                    these Terms and Conditions.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    You warrant and represent that:
                    <li>
                      You are entitled to post the Comments on our website and
                      have all necessary licenses and consents to do so;
                    </li>
                    <li>
                      The Comments do not invade any intellectual property
                      right, including without limitation copyright, patent or
                      trademark of any third party;
                    </li>
                    <li>
                      The Comments do not contain any defamatory, libelous,
                      offensive, indecent or otherwise unlawful material which
                      is an invasion of privacy;
                    </li>
                    <li>
                      The Comments will not be used to solicit or promote
                      business or custom or present commercial activities or
                      unlawful activity.
                    </li>
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    You hereby grant DevSquirrel Technologies Private Limited a
                    non-exclusive license to use, reproduce, edit and authorize
                    others to use, reproduce and edit any of your Comments in
                    any and all forms, formats or media.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    On signing up, you shall grant us the right to add your name
                    and your company logo to our customer list and website,
                    unless otherwise precluded by prior written agreement.
                  </p>
                </div>
                <div id="opt4">
                  <h2 className="font-source-sans-pro-bold">Hyperlinking</h2>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    The following organizations may link to our Website without
                    prior written approval:
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    <li>Government agencies;</li>
                    <li>Search engines;</li>
                    <li>News organizations;</li>
                    <li>
                      Online directory distributors may link to our Website in
                      the same manner as they hyperlink to the Websites of other
                      listed businesses;
                    </li>
                    <li>
                      System wide Accredited Businesses except soliciting
                      non-profit organizations, charity shopping malls, and
                      charity fundraising groups which may not hyperlink to our
                      Web site.
                    </li>
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    These organizations may link to our home page, to
                    publications or to other Website information so long as the
                    link: (a) is not in any way deceptive; (b) does not falsely
                    imply sponsorship, endorsement or approval of the linking
                    party and its products and/or services; and (c) fits within
                    the context of the linking party’s site.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    We may consider and approve other link requests from the
                    following types of organizations:
                    <li>
                      Commonly-known consumer and/or business information
                      sources;
                    </li>
                    <li>dot.com community sites;</li>
                    <li>
                      Associations or other groups representing charities;
                    </li>
                    <li>Online directory distributors;</li>
                    <li>Internet portals;</li>
                    <li>Accounting, law and consulting firms; and</li>
                    <li>Educational institutions and trade associations.</li>
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    We will approve link requests from these organizations if we
                    decide that: (a) the link would not make us look unfavorably
                    to ourselves or to our accredited businesses; (b) the
                    organization does not have any negative records with us; (c)
                    the benefit to us from the visibility of the hyperlink
                    compensates the absence of DevSquirrel Technologies Private
                    Limited; and (d) the link is in the context of general
                    resource information.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    These organizations may link to our home page so long as the
                    link: (a) is not in any way deceptive; (b) does not falsely
                    imply sponsorship, endorsement or approval of the linking
                    party and its products or services; and (c) fits within the
                    context of the linking party’s site.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    If you are one of the organizations listed in paragraph 2
                    above and are interested in linking to our website, you must
                    inform us by sending an e-mail to support@certopus.com.
                    Please include your name, your organization name, contact
                    information as well as the URL of your site, a list of any
                    URLs from which you intend to link to our Website, and a
                    list of the URLs on our site to which you would like to
                    link. Wait 2-3 weeks for a response.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    Approved organizations may hyperlink to our Website as
                    follows:
                    <li>By use of our corporate name;</li>
                    <li>
                      By use of the uniform resource locator being linked to;
                    </li>
                    <li>
                      By use of any other description of our Website being
                      linked to that makes sense within the context and format
                      of content on the linking party’s site.
                    </li>
                    <li>
                      No use of DevSquirrel Technologies Private Limited's logo
                      or other artwork will be allowed for linking absent a
                      trademark license agreement.
                    </li>
                    <h3>iFrames</h3>
                    <p className="text-customGray leading-[34px] mb-[15px]">
                      Without prior approval and written permission, you may not
                      create frames around our Webpages that alter in any way
                      the visual presentation or appearance of our Website.
                    </p>
                    <h3>Content Liability</h3>
                    <p className="text-customGray leading-[34px] mb-[15px]">
                      We shall not be hold responsible for any content that
                      appears on your Website. You agree to protect and defend
                      us against all claims that is rising on your Website. No
                      link(s) should appear on any Website that may be
                      interpreted as libelous, obscene or criminal, or which
                      infringes, otherwise violates, or advocates the
                      infringement or other violation of, any third party
                      rights.
                    </p>
                  </p>
                </div>
                <div id="opt5">
                  <h2 className="font-source-sans-pro-bold">Your Privacy</h2>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    Please read Privacy Policy section of our website.
                  </p>
                  <ul>
                    <li>
                      <Link legacyBehavior href="/privacy">
                        Privacy policy
                      </Link>
                    </li>
                  </ul>
                </div>
                <h2 className="font-source-sans-pro-bold">
                  Reservation of Rights
                </h2>
                <p className="text-customGray leading-[34px] mb-[15px]">
                  We reserve the right to request that you remove all links or
                  any particular link to our Website. You approve to immediately
                  remove all links to our Website upon request. We also reserve
                  the right to amen these terms and conditions and it’s linking
                  policy at any time. By continuously linking to our Website,
                  you agree to be bound to and follow these linking terms and
                  conditions.
                </p>
                <h2 className="font-source-sans-pro-bold">
                  Removal of links from our website
                </h2>
                <p className="text-customGray leading-[34px] mb-[15px]">
                  If you find any link on our Website that is offensive for any
                  reason, you are free to contact and inform us any moment. We
                  will consider requests to remove links but we are not
                  obligated to or so or to respond to you directly.
                </p>
                <p className="text-customGray leading-[34px] mb-[15px]">
                  We do not ensure that the information on this website is
                  correct, we do not warrant its completeness or accuracy; nor
                  do we promise to ensure that the website remains available or
                  that the material on the website is kept up to date.
                </p>
                <div id="opt6">
                  <h2 className="font-source-sans-pro-bold">Disclaimer</h2>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    To the maximum extent permitted by applicable law, we
                    exclude all representations, warranties and conditions
                    relating to our website and the use of this website. Nothing
                    in this disclaimer will:
                    <li>
                      Limit or exclude our or your liability for death or
                      personal injury;
                    </li>
                    <li>
                      Limit or exclude our or your liability for fraud or
                      fraudulent misrepresentation;
                    </li>
                    <li>
                      Limit any of our or your liabilities in any way that is
                      not permitted under applicable law; or
                    </li>
                    <li>
                      Exclude any of our or your liabilities that may not be
                      excluded under applicable law.
                    </li>
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    The limitations and prohibitions of liability set in this
                    Section and elsewhere in this disclaimer: (a) are subject to
                    the preceding paragraph; and (b) govern all liabilities
                    arising under the disclaimer, including liabilities arising
                    in contract, in tort and for breach of statutory duty.
                  </p>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    As long as the website and the information and services on
                    the website are provided free of charge, we will not be
                    liable for any loss or damage of any nature.
                  </p>
                </div>
                <div id="opt7">
                  <h2 className="font-source-sans-pro-bold">Refund Policy</h2>
                  <p className="text-customGray leading-[34px] mb-[15px]">
                    All monthly and annual payments are nonrefundable. There
                    will be no refunds or credits for partial periods of
                    service, upgrade/downgrade refunds, or refunds for service
                    periods unused with an open account. To treat everyone
                    equally, no exceptions will be made. We only offer a refund
                    if there has been a genuine billing error that our Customer
                    Support team can verify.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="theme-footer-seven mt-12">
        <div className="container mx-auto">
          <Footer />
          <div className="bottom-footer">
            <CopyRight />
          </div>
        </div>
      </footer>
      {/* /.theme-footer-one */}
    </div>
  );
};

export default TermsConditions;
