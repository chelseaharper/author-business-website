import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import './BooksPage.css';
import { useBookGenre } from '../HomePage/BookGenreContext';

interface BookListingProps {
    id: string;
    image: string;
    imageAlt: string;
    title: string;
    purchaseUrl?: string;
    children: ReactNode;
}

function BookListing({ id, image, imageAlt, title, purchaseUrl, children }: BookListingProps) {
    return (
        <div id={id} className={`book-container${purchaseUrl ? ' has-purchase-link' : ''}`}>
            <div className='bookimage'>
                <img src={image} alt={imageAlt} />
            </div>
            <div className='booktext'>
                <h2>{title}</h2>
                {children}
            </div>
            {purchaseUrl && (
                <a
                    href={purchaseUrl}
                    target='_blank'
                    rel='noreferrer'
                    className='purchase-link'
                >
                    Buy Now!
                </a>
            )}
        </div>
    );
}

interface SeriesDisclosureProps {
    title: string;
    expanded: boolean;
    onToggle: () => void;
    children: ReactNode;
}

function SeriesDisclosure({ title, expanded, onToggle, children }: SeriesDisclosureProps) {
    return (
        <div className='series-disclosure'>
            <h3
                className='series-title'
                role='button'
                tabIndex={0}
                aria-expanded={expanded}
                onClick={onToggle}
                onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onToggle();
                    }
                }}
            >
                {title} {expanded ? '▼' : '▶'}
            </h3>
            {expanded && children}
        </div>
    );
}

function ArtificeOfPowerBook() {
    return (
        <BookListing
            id='wake-of-the-phoenix'
            image='/Images/Wake of the Phoenix eBook.jpg'
            imageAlt='Cover for Wake of the Phoenix'
            title='Wake of the Phoenix'
            purchaseUrl='https://www.amazon.com/Wake-Phoenix-Artifice-Power-Saga-ebook/dp/B097P48858'
        >
            <h3>War Hero. Thiefmaster's apprentice. Traitors.</h3>
            <h3>Every title comes with a price.</h3>
            <p>Arkaen is a gods-damned saint. He sacrificed his childhood innocence fighting
                for the beleaguered rebellion in a civil war and relinquished a comfortable life
                with the man he loves to reclaim his place as high lord from corrupt nobles. Now,
                a hidden enemy is manipulating his lower lords into talk of rebellion, including
                the powerful Rogue Baron who is slowly swaying the city into questioning every move
                Arkaen makes. With the help of his near-omniscient lover's gift of foresight, Arkaen
                finds a potential ally in Niamsha, a reluctant thief trying to pay for her brother’s
                education. But Niamsha owes an insurmountable debt to the mysterious leader of her
                thieves guild and failing to pay means death—for her entire family. When her guild
                leader demands she join forces with the Rogue Baron himself, she finds herself caught
                in a political battle beyond her skills. Torn between protecting her family and following
                her conscience, Niamsha doesn't know who to trust. If Arkaen can win Niamsha's loyalty,
                he might just prevent a second civil war and the destruction of everything he fought to
                protect. Or he might get them all killed.</p>
        </BookListing>
    );
}

function TalesOfTheLaisianEmpireBook() {
    return (
        <BookListing
            id='tales-of-the-laisian-empire'
            image='/Images/Tales_of_the_Laisian_Empire_eBook.png'
            imageAlt='Cover for Tales of the Laisian Empire'
            title='Tales of the Laisian Empire'
        >
            <p>Book description coming soon.</p>
            <p><strong>Coming soon!</strong></p>
        </BookListing>
    );
}

function WhatPromiseHidesBook() {
    return (
        <BookListing
            id='on-cursed-wings'
            image='/Images/On Cursed Wings eBook.jpg'
            imageAlt='Cover for On Cursèd Wings'
            title='On Cursèd Wings'
        >
            <h3>Some curses must be kept, even in nightmares.</h3>
            <p>Annelise Quintaire loves her small, wooded village. The scents of wild magic in the
                 air. The community that comes together in times of crisis. The view... of the 
                 village's best huntsman, Bastien Cordeau. Even the unpredictable curse that drove 
                 away her mother and sisters can be managed with careful planning. But the Ravechi 
                 Wood has its own ideas about village life.
            </p>
            <p>After a sudden change of season traps a young boy in the forest, Annelise insists on 
                joining the hunt over her father's objections. It's not until she's in the woods that 
                she understands why. The forest's magic calls to something deep inside her, making her 
                question all the stories she's been told. Then, a beast leaps from the trees like a 
                raven-winged monster, abducting the lost boy from her grasp and leaving Annelise with 
                nightmares that might be real.
            </p>
            <p>Tormented by loss during the day and the cursed wood's call at night, Annelise scours 
                the woods for both boy and beast, only to find herself its next captive. But the beast 
                is not at all what she expected. He might even be the answer to a yearning she never 
                acknowledged. If the cursed wood doesn't take them both.
            </p>
            <p>Now, the fate of her village and her heart may rest... <em>On Cursèd Wings</em>.
            </p>
            <p><strong>Coming soon!</strong></p>
        </BookListing>
    );
}

function BooksPage() {
    const { genre } = useBookGenre();
    const isRomantasy = genre === 'romantasy';
    const [expandedSeries, setExpandedSeries] = useState({
        artifice: true,
        talesOfTheLaisianEmpire: true,
        whatPromiseHides: true,
    });

    const toggleSeries = (series: keyof typeof expandedSeries) => {
        setExpandedSeries((current) => ({
            ...current,
            [series]: !current[series],
        }));
    };

    const location = useLocation();

useEffect(()=> {
    if(location.hash) {
        const el = document.getElementById(location.hash.slice(1));
        if(el) {
            setTimeout(() => {
                console.log("Scrolling to:", location.hash.slice(1));
                el.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                })
            }, 100);
        }
    }
}, [location]);

    const romantasySection = (
        <section className='series-section' key='romantasy'>
            <h2 className='book-section-heading romantasy-section-heading'>Cursed and Spicy Fairy Tales</h2>
            <SeriesDisclosure
                title='What Promise Hides'
                expanded={expandedSeries.whatPromiseHides}
                onToggle={() => toggleSeries('whatPromiseHides')}
            >
                <WhatPromiseHidesBook />
            </SeriesDisclosure>
        </section>
    );

    const epicFantasySection = (
        <section className='series-section' key='epic-fantasy'>
            <h2 className='book-section-heading epic-fantasy-section-heading'>Political Epic Fantasy</h2>
            <SeriesDisclosure
                title='Artifice of Power Saga'
                expanded={expandedSeries.artifice}
                onToggle={() => toggleSeries('artifice')}
            >
                <ArtificeOfPowerBook />
            </SeriesDisclosure>
            {/* <SeriesDisclosure
                title='Tales of the Laisian Empire'
                expanded={expandedSeries.talesOfTheLaisianEmpire}
                onToggle={() => toggleSeries('talesOfTheLaisianEmpire')}
            >
                <TalesOfTheLaisianEmpireBook />
            </SeriesDisclosure> */}
        </section>
    );

    return isRomantasy
        ? <>{romantasySection}{epicFantasySection}</>
        : <>{epicFantasySection}{romantasySection}</>;
}

export default BooksPage;