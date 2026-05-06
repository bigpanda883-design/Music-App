import React from "react";
import "./Section.css";
import { FaPlay } from "react-icons/fa6";

const Section = () => {
  return (
    <div className="section">
      <div className="middle">
        <div className="left-1">
          <div className="Browsed">Browsed</div>
          <div className="left-box">
            <div className="box">
              <div className="One">
                <h4 className="Home">Home</h4>
                <h4>Trending Songs</h4>
                <h4>Trending Albums</h4>
                <h4>Recently Added</h4>
                <h4>Accounts for You</h4>
              </div>
            </div>
          </div>
          <div className="center">
            <div className="top">
              <h7 className="h7">CHARTS</h7>
              <h7>Top song</h7>
              <h7>Top Albums</h7>
            </div>
          </div>
          <div className="main-1">
            <div className="side">
              <div className="div-2">
                <span className="span">GENRES</span>
              </div>
              <div className="genres-container">
                {" "}
                <nav className="nav-one">
                  <p className="p-one-center">All Genres</p>
                  <p className="p-one-center">Afrosounds</p>
                </nav>
                <nav className="nav-one">
                  <p className="p-one-center">Hip-Hop/Rap</p>
                  <p className="p-one-min">letin</p>
                  <p className="p-one-center">jazz/Blues</p>
                </nav>
                <nav className="nav-one">
                  <p className="p-one-center">Caribbean</p>
                  <p className="p-one-min">pop</p>
                  <p className="p-one-min">R&B</p>
                </nav>
                <nav className="nav-one">
                  <p className="p-one-center">Gospel</p>
                  <p className="p-one-center">electronic</p>
                  <p className="p-one-min">Rock</p>
                </nav>
                <nav className="nav-one">
                  <p className="p-one-center">punjabi</p>
                  <p className="p-one-center">Country</p>
                  <p className="p-one-center">instrumental</p>
                </nav>
                <nav className="nav-one">
                  <p className="p-one-min">podcast</p>
                </nav>
              </div>
            </div>
          </div>
          <div className="inside-img"><img src="https://i.audiomack.com/banner-upsell.webp" alt="" /></div>
        </div>
        <div className="right-2">
          <div className="Trending">
            <span className="span-one">TRENDING SONGS</span>
            <span className="span-two">View All</span>
          </div>
          <div className="img-1">
            <section className="section-music">
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/zinoleesky/f66df36fca.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Zinoleesky</span>
                <span className="Name-2">Nostalgia</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/folapondis/94580a3d5a.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">FOLA</span>
                <span className="Name-2">FINE TING(FINE $hit)</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/bella-shmurda/92e0203f25.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Bella shmurda</span>
                <span className="Name-2">Ara(600M)</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/ayomaff/2baf17f16e.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Ayo maff</span>
                <span className="Name-2">Attact</span>
              </div>
            </section>
          </div>
          <div className="Trending">
            <span className="span-one">TRENDING ALBUMS</span>
            <span className="span-two">View All</span>
          </div>
          <div className="img-1">
            <section className="section-music">
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/iampriesst/d36f848f21.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">priesst</span>
                <span className="Name-2">KURIME TOO</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/kingpromise/b630a35e40.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">King promise</span>
                <span className="Name-2">See what We#'ve Done</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/omah-lay/d665f341af.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Bella shmurda</span>
                <span className="Name-2">Ara(600M)</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/evadolee/f8d252366e.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Ayo maff</span>
                <span className="Name-2">Attact</span>
              </div>
            </section>
          </div>
          <div className="Trending">
            <span className="span-one">TOP AUDIOMACK PLAYLISTS</span>
          </div>
          <div className="img-1">
            <section className="section-music">
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/verified-hh/f601b7f7cb.webp?width=456"
                    alt=""
                  />
                </article>
                <span className="Name">Verified:Hip-Hop</span>
                <span className="Name-3">
                  Youngboy Never Broke Again, Kodak Black, Lil Baby, Gunna,
                  Future & more!
                </span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/verified-afrobeats/f938cfb238.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Verified:Afrosounds</span>
                <span className="Name-3">
                  Press play on the best & biggest sounds out of Africa 🌍
                </span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/verified-rnb/10a50bcd64.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Verified:R&B</span>
                <span className="Name-3">
                  Fridayy, Kehlani, Brent Faiyaz & more!
                </span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/verified-pop/e5ce526e8c.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Verified:pop</span>
                <span className="Name-3">
                  Hot pop & future hits! Tap in now.
                </span>
              </div>
            </section>
          </div>
          <div className="Trending">
            <span className="span-one">TOP SONGS IN ng</span>
            <span className="span-two">View All</span>
          </div>
          <div className="img-1">
            <section className="section-music">
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/bella-shmurda/92e0203f25.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Bella shmurda</span>
                <span className="Name-2">Ara(600M)</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/zinoleesky/f66df36fca.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Zinoleesky</span>
                <span className="Name-2">Nostalgia</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/wizkid/1d75cffe36.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Wizkid&Asake</span>
                <span className="Name-2">Jogodo</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/ayomaff/2baf17f16e.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Ayo maff</span>
                <span className="Name-2">Attact</span>
              </div>
            </section>
          </div>
          <div className="Trending">
            <span className="span-one">TOP ALBUMS IN ng</span>
            <span className="span-two">View All</span>
          </div>
          <div className="img-1">
            <section className="section-music">
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/omah-lay/d665f341af.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Omah lay</span>
                <span className="Name-2">CLARITY OF MIND</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/evadolee/f8d252366e.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Evado</span>
                <span className="Name-2">Promise land</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/seyivibezmusic/2a0cf51cca.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Seyi</span>
                <span className="Name-2">fuji MOTO</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/folapondis/0e26eff7c5.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">FOLA</span>
                <span className="Name-2">catharsis</span>
              </div>
            </section>
          </div>
          <div className="Trending-one">
            <span className="span-one">AUDIOMACK WORLD</span>
            <span className="span-two">VISIT AUDIOMACK WORLD</span>
          </div>
          <div className="img-2">
            <section className="section-music-one">
              <div className="music-two">
                <img
                  className="img-music-one"
                  src="https://i.audiomack.com/_am-blog/2026/04/BigXThaPlug-Fine-Tuned-Thumbnail--2-.png?width=980"
                  alt=""
                />
                <span className="Name-three">
                  Watch BigXthaPlug & 600 Ent. Perform Live for ‘Fine Tuned’
                </span>
                <span className="Name-4">
                  The Dallas rap collective brings the energy with piano-led
                  performances of “6WA” and “I GO”
                </span>
              </div>
              <div className="music-two">
                <img
                  className="img-music-one"
                  src="https://i.audiomack.com/_am-blog/2026/03/Trim-16x9.jpg?width=980"
                  alt=""
                />
                <span className="Name-three">You Need To Hear: Trim</span>
                <span className="Name-4">
                  Meet the South Carolina rapper embracing the power of
                  collaboration.
                </span>
              </div>
            </section>
          </div>
          <div className="Trending">
            <span className="span-one">TOP ALBUMS IN ng</span>
            <span className="span-two">View All</span>
          </div>
          <div className="img-1">
            <section className="section-music">
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/yankyfoundation/5b0000f7de.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Lucky fresh</span>
                <span className="Name-3">Arise cover</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/Qwamestars/071c325c57.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">DJ Elismart</span>
                <span className="Name-3">Best of DJ Elismart & asake,foc</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/babatundeelijah72/01df42b199.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Qwame Stars</span>
                <span className="Name-3">On My Way Feat.Cojo Rae</span>
              </div>
              <div className="music-one">
                <article className="input-play">
                  <img
                    className="img-music"
                    src="https://i.audiomack.com/luckyfresh-1/ceddef0283.webp?width=456"
                    alt=""
                  />
                  <span className="play">
                    <FaPlay />
                  </span>
                </article>
                <span className="Name">Yanky Foundation</span>
                <span className="Name-3">BIG JAY Happy-Birthday</span>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section;
