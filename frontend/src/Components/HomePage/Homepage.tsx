import Books from './Books';
import './Homepage.css';
import NewsletterForm from './NewsletterForm';
import ProgressWidget from './ProgressWidget';
import { Link } from 'react-router-dom';
import { useBookGenre } from './BookGenreContext';
import type { ReactNode } from 'react';

function NewsUpdateCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="news-update-card">
      <h3>{title}</h3>
      <div className="news-update-card-content">{children}</div>
    </article>
  );
}

function Homepage({books} : {books: {id: string, title: string, coverImage: string}[]}) {
  const { genre } = useBookGenre();

    if (!genre) {
        return null; // Landing page should be shown at router level
    }

    const isRomantasy = genre === 'romantasy';
    const renderReleaseContent = () => (
      <>
        {isRomantasy && (
          <>
            <h2><em>On Cursed Wings</em> - Upcoming Release!</h2>
            <div className="release-columns">
              <img
                src="/Images/On Cursed Wings eBook.jpg"
                alt="Cover for On Cursed Wings"
                className="release-image"
              />
              <div className="release-text">
                <p>Look out for the upcoming release of <em>On Curséd Wings</em>, a gothic reimagining of
                Gabrielle-Suzanne de Villeneuve's original Beauty and the Beast tale with a cursed
                forest reminiscent of Naomi Novik's Uprooted.
                </p>
                <p>
                  The Ravechi Wood is no place for a family, and certainly no place for young love. But
                  Annelise Quintaire has known no other life. Her family moved to the small village in the
                  center of these cursed woods when she was only a young girl. And who couldn't love the
                  vibrance of the magic swirling around her home?
                </p>
                <p>
                  Something more than twisted trees lives in these woods, however, and Annelise may not
                  be able to hide from the creature that stalks her nightmares. She may not even want to.
                </p>
                <p><strong>Releasing March of 2027!</strong></p>
              </div>
            </div>
          </>
        )}
        {!isRomantasy && (
          <>
            <h2><em>Wake of the Phoenix</em> extended edition release!</h2>
            <div className="release-columns">
              <img
                src="/Images/Wake of the Phoenix eBook.jpg"
                alt="Cover for Wake of the Phoenix"
                className="release-image"
              />
              <div className="release-text">
                <p>A new, extended version of the first book in the Artifice of Power Saga,
                    <em>Wake of the Phoenix</em>, was released via Kickstarter in April of 2026.
                    This new edition features:
                </p>
                <ul>
                    <li>New, Updated Cover!</li>
                    <li>Additional Chapters!</li>
                    <li>A brand new epilogue!</li>
                </ul>
                <p>
                    The rebellion is over, but for the war hero prince of Sentar Province,
                    the troubles are just beginning. Caught between his duty to his people
                    and his duty to the omnicient prophet he met--and learned to love--while
                    fighting for justice against his corrupt leaders, he's the most powerful pawn
                    the Laisian empire has ever seen. The thief whose very presence derails his
                    lover's plans wants nothing to do with either of them. But when did the poor
                    ever get what<em> they </em> want? Together, they might find a way to heal
                    the damage done by a brutal tyrant already dead. Or they might tear this
                    province apart.
                </p>
              </div>
            </div>
          </>
        )}
      </>
    );

    return(
        <>
        <Books books={books}/>
    <div className="homepage-layout">

        <aside className="homepage-sidebar">
          {/* Temporarily hidden while this branch is focused on the Romantasy view.
          <div className="sidebar-card genre-selector">
            <p className="genre-label">Currently viewing: <strong>{isRomantasy ? 'Romantasy' : 'Epic Fantasy'}</strong></p>
            <div className="genre-buttons">
              {!isRomantasy && <button onClick={() => setGenre('romantasy')} className="genre-switch-button">Switch to Romantasy</button>}
              {isRomantasy && <button onClick={() => setGenre('epic-fantasy')} className="genre-switch-button">Switch to Epic Fantasy</button>}
            </div>
          </div>
          */}

          <div className="sidebar-card">
            <NewsletterForm></NewsletterForm>
          </div>

          {isRomantasy && (
            <div className="main-card homepage-mobile-release">
              {renderReleaseContent()}
            </div>
          )}

          <div className="sidebar-card">
            <h2>Current Project</h2>
             {!isRomantasy && (<>
            <ProgressWidget
                projectTitle='Artifice of Power Saga: Rise of the Moirai'
                drafting={54}
                selfEdit={14}
                proEdit={0}
                releasePrep={0}
            />
            </>)}

            {isRomantasy && (
              <>
                <ProgressWidget
                    projectTitle='On Cursed Wings'
                    drafting={100}
                    selfEdit={100}
                    proEdit={100}
                    releasePrep={75}
                />

                <ProgressWidget
                    projectTitle='On Withered Strings'
                    drafting={100}
                    selfEdit={21}
                    proEdit={0}
                    releasePrep={0}
                />
              </>
            )}

            {!isRomantasy && (
              <p className="genre-note">Check back soon for updates on epic fantasy projects!</p>
            )}
            
          </div>

          <div className="sidebar-card">
            <h2>Recent Reads</h2>
            {isRomantasy && (
              <p>Recent reads have been <em>The Hurricane Wars</em> by Thea Guanzon 
              and <em>Reign & Ruin</em> by J. D. Evans. <em>The Hurricane Wars</em> was a really 
              fun read. I'm still working my way through <em>Reign & Ruin</em>, but it's certainly 
              holding it's own so far as well.</p>
            )}
            {!isRomantasy && (
              <p>Currently I'm reading Martin's <em>A Game of Thrones</em> for the first time...
                yes, I'm a political epic fantasy author who had never read <em>A Game of Thrones</em>.
                I also greatly enjoyed reading the first few books in Sanderson's Stormlight Archives recently.
            </p>
            )}
          </div>
        </aside>

        <main className="homepage-main">
          <div className={`main-card${isRomantasy ? ' romantasy-release-desktop' : ''}`}>
            {renderReleaseContent()}
          </div>

          {/* <div className="main-card">
            <h2>Upcoming Appearances</h2>
            <p>No Current Events</p>
          </div> */}

          <div className="main-card">
            <h2>News & Updates</h2>
            {isRomantasy && (
              <>
              <NewsUpdateCard title="What Promise Hides coming soon!">
              <p>
                <em>On Cursed Wings</em>, book one of my new series, is currently in the final stages of 
                professional editing and will be released in March of 2027! This gothic fairy tale 
                reimagining of Gabrielle-Suzanne de Villeneuve's original Beauty and the Beast is 
                Naomi Novik's Uprooted meets Beauty and the Beast before Disney made it about 
                stockholm syndrome.
              </p>
              <p>
                The second book in the series, <em>On Withered Strings</em>, is almost ready for beta
                readers, which is the last step before professional editing. By the 
                time <em>On Cursed Wings</em> releases, book 2 will be ready to go and 
                book 3 will be entering it's own beta rounds.
              </p>
              </NewsUpdateCard>
              <NewsUpdateCard title="Artifice of Power Saga Updates">
                  <p>Unfortunately, the sequel to my debut novel, <em>Wake of the Phoenix</em>, is indefinitely 
                    delayed due to creative and production issues. I don't have a timeline for the next 
                    release but will keep readers updated when there is concrete information to share.
                  </p>
                </NewsUpdateCard>
              </>
            )}
            {!isRomantasy && (
              <NewsUpdateCard title="Artifice of Power Saga Updates">
              <p>
                The Kickstarter for the limited edition of <em>Wake of the Phoenix</em>, a hardback with
                foil embossed dust jacket featuring the last release of the original cover,
                is nearing final fulfillment! This project was funded back in mid-April and e-books
                have already been sent to backers. The physical proof was received in late November
                and approved early December, with orders already placed for final fulfillment. If you
                missed this Kickstarter and are looking for another shot, keep an eye on our 
                <Link to="/kickstarter"> Kickstarters page</Link> for updates and upcoming campaigns.
              </p>
              </NewsUpdateCard>
            )}
          </div>
        </main>

      </div>
    </>)
}

export default Homepage;