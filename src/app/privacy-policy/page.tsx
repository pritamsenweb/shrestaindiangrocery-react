import PageTitle from "@/componenets/PageTitle";

function PrivacyPolicyPage() {
    return (
        <>
        <PageTitle title="Privacy Policy" />
        
        <div className="w-full flex flex-col justify-center px-10 gap-4 pt-10 pb-10">
            
        <h3 className="text-lg font-semibold font-[23px]">What is a privacy policy?</h3>
        <p>A privacy policy is a legal document where you disclose what data you collect from users, how you manage the collected data and how you use that data. The important objective of a privacy policy is to inform users how you collect, use and manage the collected.</p>

        <h3 className="text-lg font-semibold font-[23px]">Is the privacy policy generator free to use?</h3>
        <p>The Privacy Policy Generator (privacypolicygenerator.info) is a free generator of privacy policies for websites, apps & Facebook pages/app. You can use our free generator to create the privacy policy for your business.</p>

        <h3 className="text-lg font-semibold font-[23px]">Why is a privacy policy important?</h3>
        <p>The most important thing to remember is that a privacy policy is required by law if you collect data from users, either directly or indirectly. For example, if you have a contact form on your website you need a privacy policy. But you will also need a privacy policy if you use analytics tools such as Google Analytics.</p>

        <h3 className="text-lg font-semibold font-[23px]">Where do I put my privacy policy?</h3>
        <p>Usually, you can find privacy policies in the footer of a website. We recommend that you place your privacy policy in easy to find locations on your website.</p>

        <h3 className="text-lg font-semibold font-[23px]">What should the privacy policy include?</h3>
        <p>A standard privacy policy should include: what data you collect from visitors, how you collect it, why you are collecting the data, how you are using the data.</p>  

        <h3 className="text-lg font-semibold font-[23px]">Can I copy someone else's privacy policy?</h3>
        <p>We do not recommend copying someone else's privacy policy. First of all, privacy policies are copyright-protected legal documents. But most importantly, a privacy policy must be generated based on the exact data you collect. Our privacy policy generator can help you with this.</p>
        </div>
        </>
        
    );
}

export default PrivacyPolicyPage;