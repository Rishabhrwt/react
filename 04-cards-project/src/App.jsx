import Card from './components/card'


const App = () => {


    const jobs = [
  {
    brandlogo: "https://logos-world.net/wp-content/uploads/2020/09/Google-Symbol.png",
    company: "Google",
    datePosted: "5 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$42/hour",
    location: "Bengaluru, India"
  },
  {
    brandlogo: "https://logos-world.net/wp-content/uploads/2020/09/Microsoft-Logo.png",
    company: "Microsoft",
    datePosted: "1 week ago",
    post: "Software Engineer II",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$48/hour",
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://logos-world.net/wp-content/uploads/2020/04/Amazon-Logo.png",
    company: "Amazon",
    datePosted: "3 days ago",
    post: "Frontend Development Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$40/hour",
    location: "Bengaluru, India"
  },
  {
    brandlogo: "https://pngimg.com/uploads/meta/meta_PNG12.png",
    company: "Meta",
    datePosted: "2 weeks ago",
    post: "React Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$52/hour",
    location: "Gurugram, India"
  },
  {
    brandlogo: "https://clipground.com/images/logo-apple-clipart-4.png",
    company: "Apple",
    datePosted: "10 days ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://pngimg.com/uploads/netflix/netflix_PNG10.png",
    company: "Netflix",
    datePosted: "4 weeks ago",
    post: "Senior Frontend Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://s3.amazonaws.com/freebiesupply/large/2x/adobe-logo-transparent.png",
    company: "Adobe",
    datePosted: "6 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$38/hour",
    location: "Noida, India"
  },
  {
    brandlogo: "https://logos-world.net/wp-content/uploads/2020/10/Salesforce-Logo.png",
    company: "Salesforce",
    datePosted: "3 weeks ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$46/hour",
    location: "Bengaluru, India"
  },
  {
    brandlogo: "https://download.logo.wine/logo/Oracle_Corporation/Oracle_Corporation-Logo.wine.png",
    company: "Oracle",
    datePosted: "8 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$44/hour",
    location: "Pune, India"
  },
  {
    brandlogo: "https://logos-world.net/wp-content/uploads/2020/05/Uber-Logo.png",
    company: "Uber",
    datePosted: "10 weeks ago",
    post: "Frontend Software Engineer",
    tag1: "Part Time",
    tag2: "Senior Level",
    pay: "$58/hour",
    location: "Bengaluru, India"
  }
];

  return (
    <div className='parent'>
        {jobs.map(function(elem, idx){
          
          return <div key={idx}>
            <Card company = {elem.company} post = {elem.post} tag1 = {elem.tag1} tag2 = {elem.tag2} pay = {elem.pay} brandlogo = {elem.brandlogo} dateposted = {elem.datePosted} />
          </div>
        })}
    </div>
  )
}

export default App