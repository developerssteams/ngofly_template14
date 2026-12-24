import { memo } from "react";
import usePage from "../lib/usePage";
import { Link } from "react-router-dom";

function Home() {
  const ref = usePage("home");
  return (
    <div ref={ref} data-page="home">
      <div className="g-tick">
        <div className="w">
          <span>URGENT</span>
          <span>Food and learning for children in need · 60% funded</span>
          <Link to="/campaigns" style={{ marginLeft: "auto", textDecoration: "underline" }}>
            Donate now →
          </Link>
        </div>
      </div>
      <section className="g-hero" style={{ padding: "56px 0 70px" }}>
        <div className="w">
          <span className="g-k">Verified causes · Transparent impact</span>
          <h1 style={{ marginTop: "18px" }}>
            Food. Shelter. <span style={{ color: "#D32F35" }}>Dignity.</span> For every person.
          </h1>
          <div className="g-hgrid">
            <img src="/images/outdoor-class.jpg" alt="Teacher with children at an outdoor class" />
            <div className="side">
              <p style={{ fontSize: "16px", lineHeight: "1.6" }}>
                We reach people in need with food, education and a way back to a stable life. Your donation goes
                straight to the cause you choose.
              </p>
              <Link to="/campaigns" className="g-btn">
                Donate Now
              </Link>
              <Link to="/#how" className="g-btn o">
                See how it works
              </Link>
              <p className="g-mu" style={{ fontSize: "12.5px", fontWeight: "700", marginTop: "auto" }}>
                80G TAX RECEIPT / SECURE PAYMENTS / IMPACT UPDATES
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="g-stats">
        <div className="w">
          <div>
            <b>12,500+</b>
            <span className="g-o" style={{ fontSize: "13px", letterSpacing: ".08em", fontWeight: "500" }}>
              Lives impacted
            </span>
          </div>
          <div>
            <b>3.2 lakh+</b>
            <span className="g-o" style={{ fontSize: "13px", letterSpacing: ".08em", fontWeight: "500" }}>
              Meals served
            </span>
          </div>
          <div>
            <b>48+</b>
            <span className="g-o" style={{ fontSize: "13px", letterSpacing: ".08em", fontWeight: "500" }}>
              Campaigns completed
            </span>
          </div>
          <div>
            <b>260+</b>
            <span className="g-o" style={{ fontSize: "13px", letterSpacing: ".08em", fontWeight: "500" }}>
              Volunteers
            </span>
          </div>
        </div>
      </section>
      <section className="g-sec" style={{ borderTop: "0" }}>
        <div className="w">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
            }}
          >
            <div>
              <span className="g-k">Featured campaigns</span>
              <h2 className="g-h">Urgent needs you can support today</h2>
            </div>
            <Link to="/campaigns" className="g-btn k">
              View all campaigns
            </Link>
          </div>
          <div className="g-cols">
            <div className="g-col">
              <img src="/images/grain-hands.jpg" alt="Food and learning for children in need" />
              <div>
                <span className="g-k" style={{}}>
                  Urgent · Food
                </span>
              </div>
              <h3>Food and learning for children in need</h3>
              <div className="g-bar">
                <i style={{ width: "60%" }}></i>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700", fontSize: "13px" }}>
                <span>
                  ₹1,80,000{" "}
                  <span className="g-mu" style={{ fontWeight: "400" }}>
                    of ₹3,00,000
                  </span>
                </span>
                <span>60%</span>
              </div>
              <Link to="/campaigns" className="g-btn o" style={{ marginTop: "auto" }}>
                Donate · 214 donors
              </Link>
            </div>
            <div className="g-col">
              <img src="/images/tree-plantation.jpg" alt="Plant a tree with every child in our community" />
              <div>
                <span className="g-k" style={{ background: "#1F2024" }}>
                  Environment
                </span>
              </div>
              <h3>Plant a tree with every child in our community</h3>
              <div className="g-bar">
                <i style={{ width: "45%" }}></i>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700", fontSize: "13px" }}>
                <span>
                  ₹67,500{" "}
                  <span className="g-mu" style={{ fontWeight: "400" }}>
                    of ₹1,50,000
                  </span>
                </span>
                <span>45%</span>
              </div>
              <Link to="/campaigns" className="g-btn o" style={{ marginTop: "auto" }}>
                Donate · 96 donors
              </Link>
            </div>
            <div className="g-col">
              <img src="/images/unity-globe.jpg" alt="Join hands for our community relief fund" />
              <div>
                <span className="g-k" style={{ background: "#1F2024" }}>
                  Disaster relief
                </span>
              </div>
              <h3>Join hands for our community relief fund</h3>
              <div className="g-bar">
                <i style={{ width: "55%" }}></i>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700", fontSize: "13px" }}>
                <span>
                  ₹2,75,000{" "}
                  <span className="g-mu" style={{ fontWeight: "400" }}>
                    of ₹5,00,000
                  </span>
                </span>
                <span>55%</span>
              </div>
              <Link to="/campaigns" className="g-btn o" style={{ marginTop: "auto" }}>
                Donate · 158 donors
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="g-sec">
        <div className="w">
          <span className="g-k">Our services</span>
          <h2 className="g-h">Where your support goes</h2>
          <div className="g-chk">
            <div className="g-box">
              <img src="/images/grain-hands.jpg" alt="Food distribution" />
              <div>
                <b>NO. 01</b>
                <h3 className="g-o" style={{ fontSize: "18.5px", marginTop: "6px" }}>
                  Food distribution
                </h3>
                <p className="g-mu" style={{ marginTop: "8px" }}>
                  Ration kits and fresh meals for families and children who would otherwise go hungry.
                </p>
              </div>
            </div>
            <div className="g-box">
              <img src="/images/outdoor-class.jpg" alt="Education support" />
              <div>
                <b>NO. 02</b>
                <h3 className="g-o" style={{ fontSize: "18.5px", marginTop: "6px" }}>
                  Education support
                </h3>
                <p className="g-mu" style={{ marginTop: "8px" }}>
                  Free daily classes for children who cannot reach or afford a school.
                </p>
              </div>
            </div>
            <div className="g-box">
              <img src="/images/schoolgirls.jpg" alt="Girl child education" />
              <div>
                <b>NO. 03</b>
                <h3 className="g-o" style={{ fontSize: "18.5px", marginTop: "6px" }}>
                  Girl child education
                </h3>
                <p className="g-mu" style={{ marginTop: "8px" }}>
                  Books, uniforms and fees so that girls stay in school and finish their studies.
                </p>
              </div>
            </div>
            <div className="g-box">
              <img src="/images/open-class.jpg" alt="Community learning centres" />
              <div>
                <b>NO. 04</b>
                <h3 className="g-o" style={{ fontSize: "18.5px", marginTop: "6px" }}>
                  Community learning centres
                </h3>
                <p className="g-mu" style={{ marginTop: "8px" }}>
                  Open-air and village classrooms run by trained local volunteers.
                </p>
              </div>
            </div>
            <div className="g-box">
              <img src="/images/women-group.jpg" alt="Women empowerment" />
              <div>
                <b>NO. 05</b>
                <h3 className="g-o" style={{ fontSize: "18.5px", marginTop: "6px" }}>
                  Women empowerment
                </h3>
                <p className="g-mu" style={{ marginTop: "8px" }}>
                  Self-help groups, skill training and savings support that help women earn independently.
                </p>
              </div>
            </div>
            <div className="g-box">
              <img src="/images/tree-plantation.jpg" alt="Tree plantation" />
              <div>
                <b>NO. 06</b>
                <h3 className="g-o" style={{ fontSize: "18.5px", marginTop: "6px" }}>
                  Tree plantation
                </h3>
                <p className="g-mu" style={{ marginTop: "8px" }}>
                  Plantation drives with children that make neighbourhoods greener and healthier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="g-sec" id="how" style={{ background: "#fff" }}>
        <div className="w">
          <span className="g-k">How it works</span>
          <h2 className="g-h">Four steps. Real help.</h2>
          <div className="g-steps">
            <div>
              <i>01</i>
              <h3 className="g-o" style={{ fontSize: "18.5px", marginTop: "10px" }}>
                Find your cause
              </h3>
              <p className="g-mu" style={{ marginTop: "8px" }}>
                Browse verified campaigns and pick the one closest to your heart.
              </p>
            </div>
            <div>
              <i>02</i>
              <h3 className="g-o" style={{ fontSize: "18.5px", marginTop: "10px" }}>
                Make your donation
              </h3>
              <p className="g-mu" style={{ marginTop: "8px" }}>
                Pay securely by UPI, card or net banking and get your 80G receipt.
              </p>
            </div>
            <div>
              <i>03</i>
              <h3 className="g-o" style={{ fontSize: "18.5px", marginTop: "10px" }}>
                We deliver the help
              </h3>
              <p className="g-mu" style={{ marginTop: "8px" }}>
                Our team takes your support to the people who need it on the ground.
              </p>
            </div>
            <div>
              <i>04</i>
              <h3 className="g-o" style={{ fontSize: "18.5px", marginTop: "10px" }}>
                See your impact
              </h3>
              <p className="g-mu" style={{ marginTop: "8px" }}>
                Receive photos and updates showing exactly what your donation did.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="g-sec">
        <div className="w g-ab">
          <div style={{ padding: "0 18px 18px 0" }}>
            <img
              src="/images/volunteer-reading.jpg"
              alt="Volunteer reading a book with a group of children"
              style={{
                width: "100%",
                aspectRatio: "5/4",
                border: "2px solid #1F2024",
                boxShadow: "18px 18px 0 #E03A3E",
              }}
            />
          </div>
          <div>
            <span className="g-k">Who we are</span>
            <h2 className="g-h">Built on trust. Run in the open.</h2>
            <p className="g-mu" style={{ marginTop: "18px", fontSize: "15px" }}>
              We began as a handful of volunteers serving hot meals on weekends. Today we run food drives, open-air
              classes and women's self-help groups in the neighbourhoods that need them most. Every campaign is verified
              and every rupee is accounted for.
            </p>
            <div className="g-fe">
              <div>
                <b className="g-o" style={{ fontSize: "15px" }}>
                  Verified causes
                </b>
                <div className="g-mu" style={{ fontSize: "12.5px" }}>
                  Each campaign is checked before it goes live.
                </div>
              </div>
              <div>
                <b className="g-o" style={{ fontSize: "15px" }}>
                  80G tax benefit
                </b>
                <div className="g-mu" style={{ fontSize: "12.5px" }}>
                  Instant receipt for your tax deduction.
                </div>
              </div>
              <div>
                <b className="g-o" style={{ fontSize: "15px" }}>
                  Live impact updates
                </b>
                <div className="g-mu" style={{ fontSize: "12.5px" }}>
                  Photos and reports from the field.
                </div>
              </div>
              <div>
                <b className="g-o" style={{ fontSize: "15px" }}>
                  Secure giving
                </b>
                <div className="g-mu" style={{ fontSize: "12.5px" }}>
                  Trusted payment gateway, safe checkout.
                </div>
              </div>
            </div>
            <Link to="/about" className="g-btn k">
              Know more about us
            </Link>
          </div>
        </div>
      </section>
      <section className="g-sec" style={{ background: "#D32F35", color: "#fff" }}>
        <div className="w">
          <h2 className="g-h" style={{ margin: "0" }}>
            Become a monthly hero for a child
          </h2>
          <p style={{ fontSize: "16px", lineHeight: "1.6", marginTop: "14px", maxWidth: "620px" }}>
            A small gift every month lets us plan food and classes in advance. Pick a plan, change or cancel it any
            time.
          </p>
          <div className="g-plans">
            <div className="g-plan">
              <span className="g-o" style={{ letterSpacing: ".1em", fontSize: "13px", color: "#C4282D" }}>
                Supporter
              </span>
              <b>₹500</b>
              <span className="g-mu" style={{ fontSize: "13px", minHeight: "46px" }}>
                Ration support for one child · per month
              </span>
              <Link to="/campaigns" className="g-btn k">
                Start giving
              </Link>
            </div>
            <div className="g-plan">
              <span className="g-o" style={{ letterSpacing: ".1em", fontSize: "13px", color: "#C4282D" }}>
                Sustainer
              </span>
              <b>₹1,000</b>
              <span className="g-mu" style={{ fontSize: "13px", minHeight: "46px" }}>
                Ration and a school kit for one child · per month
              </span>
              <Link to="/campaigns" className="g-btn k">
                Start giving
              </Link>
            </div>
            <div className="g-plan">
              <span className="g-o" style={{ letterSpacing: ".1em", fontSize: "13px", color: "#C4282D" }}>
                Champion
              </span>
              <b>₹2,500</b>
              <span className="g-mu" style={{ fontSize: "13px", minHeight: "46px" }}>
                Food and classes for a small group · per month
              </span>
              <Link to="/campaigns" className="g-btn k">
                Start giving
              </Link>
            </div>
            <div className="g-plan">
              <span className="g-o" style={{ letterSpacing: ".1em", fontSize: "13px", color: "#C4282D" }}>
                Guardian
              </span>
              <b>₹5,000</b>
              <span className="g-mu" style={{ fontSize: "13px", minHeight: "46px" }}>
                A full month of one open class · per month
              </span>
              <Link to="/campaigns" className="g-btn k">
                Start giving
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="g-sec">
        <div className="w">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "16px",
            }}
          >
            <div>
              <span className="g-k">Our donors</span>
              <h2 className="g-h">
                People who made it possible <small className="smp">sample</small>
              </h2>
            </div>
            <div className="g-o" style={{ fontSize: "17.5px" }}>
              1,840+ donors &nbsp;/ <span style={{ color: "#C4282D" }}>₹38.6 lakh raised</span>
            </div>
          </div>
          <div style={{ overflowX: "auto", marginTop: "32px" }}>
            <table className="g-tbl">
              <thead>
                <tr>
                  <th>Donor</th>
                  <th>Campaign</th>
                  <th>When</th>
                  <th style={{ textAlign: "right" }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>Anonymous donor</b>
                  </td>
                  <td>Food and learning</td>
                  <td className="g-mu">Today</td>
                  <td style={{ textAlign: "right" }}>
                    <b className="g-o" style={{ fontSize: "17.5px", color: "#C4282D" }}>
                      ₹500
                    </b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Priya S.</b>
                  </td>
                  <td>Plant a tree</td>
                  <td className="g-mu">Yesterday</td>
                  <td style={{ textAlign: "right" }}>
                    <b className="g-o" style={{ fontSize: "17.5px", color: "#C4282D" }}>
                      ₹2,500
                    </b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Rahul M.</b>
                  </td>
                  <td>Relief fund</td>
                  <td className="g-mu">2 days ago</td>
                  <td style={{ textAlign: "right" }}>
                    <b className="g-o" style={{ fontSize: "17.5px", color: "#C4282D" }}>
                      ₹1,100
                    </b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Anonymous donor</b>
                  </td>
                  <td>Open-air classes</td>
                  <td className="g-mu">3 days ago</td>
                  <td style={{ textAlign: "right" }}>
                    <b className="g-o" style={{ fontSize: "17.5px", color: "#C4282D" }}>
                      ₹251
                    </b>
                  </td>
                </tr>
                <tr>
                  <td>
                    <b>Sunita D.</b>
                  </td>
                  <td>School kits for girls</td>
                  <td className="g-mu">Last week</td>
                  <td style={{ textAlign: "right" }}>
                    <b className="g-o" style={{ fontSize: "17.5px", color: "#C4282D" }}>
                      ₹5,000
                    </b>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="g-sec" style={{ background: "#fff" }}>
        <div className="w">
          <span className="g-k">Donor stories</span>
          <h2 className="g-h">
            What our donors say <small className="smp">sample</small>
          </h2>
          <div className="g-quotes">
            <figure>
              <blockquote>
                I sponsor a school kit every month. The photos and the receipt reach me on time, every time.
              </blockquote>
              <figcaption className="g-o" style={{ marginTop: "16px", letterSpacing: ".08em", fontSize: "13px" }}>
                Anita R. / Jaipur
              </figcaption>
            </figure>
            <figure>
              <blockquote>
                We donated on my father's birthday. The team shared pictures from the food drive the same week.
              </blockquote>
              <figcaption className="g-o" style={{ marginTop: "16px", letterSpacing: ".08em", fontSize: "13px" }}>
                Vikram J. / Pune
              </figcaption>
            </figure>
            <figure>
              <blockquote>
                Small amount, but I can see exactly where it went. That is why I keep giving here.
              </blockquote>
              <figcaption className="g-o" style={{ marginTop: "16px", letterSpacing: ".08em", fontSize: "13px" }}>
                Meera K. / Delhi
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="ip-sec ip-tint mb-sec" id="member-plan">
        <div className="w">
          <div className="mb-head">
            <span className="ip-ey">Membership plan</span>
            <h2>Pick a plan and start your journey</h2>
          </div>
          <div className="mb-card">
            <img src="/images/unity-globe.jpg" alt="Hands joined around a globe" />
            <div className="mb-txt">
              <h3>Be a part of change with our membership plans</h3>
              <p>
                When you join as a member, you don't just support us financially. You become a part of our mission to
                bring positive change in society. Your membership helps us run projects, support underprivileged
                communities and continue our efforts for a better tomorrow. Select a plan that suits you and walk with
                us on this journey of hope and impact.
              </p>
              <Link to="/membership" className="ip-btn">
                Explore Plan &nbsp;→
              </Link>
              <span className="mb-no" aria-hidden="true">
                01
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="g-nl">
        <div className="w">
          <h2
            className="g-o"
            style={{ flex: "1 1 380px", fontSize: "clamp(24px,2.6vw,34px)", lineHeight: "1.05", fontWeight: "700" }}
          >
            Impact stories and new campaigns. In your inbox.
          </h2>
          <form style={{ flex: "1 1 360px", display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <label htmlFor="nl" style={{ position: "absolute", left: "-9999px" }}>
              Email address
            </label>
            <input id="nl" type="email" placeholder="name@email.com" />
            <button type="button" className="g-btn" style={{ border: "0", cursor: "pointer", minHeight: "52px" }}>
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default memo(Home);
