import './Kickstarters.css';
import CollapsibleSection from './CollapsibleSection';
import CampaignCard from './CampaignCard';


const kickstarters = [
    {
        id: 'wake-special',
        title: 'Wake of the Phoenix: Limited Edition Hardcover',
        description: `Limited edition hardcover of the first title 
        in the Artifice of Power Saga, including character illustrations,
        additional chapters, and foil jacket. This edition features the final
        release of the original cover of Wake of the Phoenix.`,
        image: 'Images/Wake_Hardcover_Proof.jpg',
        url: 'https://www.kickstarter.com/projects/crharper/wake-of-the-phoenix-limited-edition-hardcover',
        status: 'funded'

    },
]

const activeCampaigns = kickstarters.filter(c => c.status === 'active');
const fundedCampaigns = kickstarters.filter(c => c.status === 'funded');
const failedCampaigns = kickstarters.filter(c => c.status === 'failed');
const upcomingCampaigns = kickstarters.filter(c => c.status === 'upcoming');


function Kickstarters()  {
    return (
        <div>
            <div className="backer-container">
                <h1>
                    Kickstarter Backer's Wall of Honor
                </h1>
                <p>
                    Special thank you to each of the below people for their early support of the
                    <em>Artifice of Power Saga</em>. The re-release of <em>Wake of the Phoenix</em>
                    would not be as exceptional a product without their support, and readers are the
                    most important part of any book release.
                </p>
                <ul>
                    <li>Dave Smith</li>
                    <li>Don Harper</li>
                    <li>Geoff Zahn</li>
                    <li>Chris Smith</li>
                    <li>Jamie Williams</li>
                    <li>Chad Barnard</li>
                    <li>Leslie Parsons</li>
                    <li>Katherine Leslie</li>
                    <li>Veronica Rodriguez</li>
                    <li>Keisha Marie</li>
                    <li>R Stewart</li>
                    <li>Jessica Hoppe</li>
                    <li>Florentina</li>
                    <li>Morgan</li>
                    <li>Jerdarius Collier</li>
                </ul>
            </div>
                {activeCampaigns.length > 0 && (
                    <CollapsibleSection title="Active Campaigns">
                    {activeCampaigns.map(c => (<CampaignCard key={c.id} campaign={c} />))}
                    </CollapsibleSection>
                )}
                {upcomingCampaigns.length > 0 && (
                    <CollapsibleSection title="Upcoming Campaigns">
                    {upcomingCampaigns.map(c => (<CampaignCard key={c.id} campaign={c} />))}
                    </CollapsibleSection>
                )}
                {fundedCampaigns.length > 0 && (
                    <CollapsibleSection title="Funded Campaigns">
                    {fundedCampaigns.map(c => (<CampaignCard key={c.id} campaign={c} />))}
                    </CollapsibleSection>
                )}
                {failedCampaigns.length > 0 && (
                    <CollapsibleSection title="Failed Campaigns">
                    {failedCampaigns.map(c => (<CampaignCard key={c.id} campaign={c} />))}
                    </CollapsibleSection>
                )}
            
        </div>
    )
}

export default Kickstarters;