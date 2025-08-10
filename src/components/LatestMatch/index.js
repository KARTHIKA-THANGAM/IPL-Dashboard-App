// Write your code here
import './index.css'

const LatestMatch = props => {
  const {matchDetails} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = matchDetails
  return (
    <div className="latest-match-container">
      <div className="date-venue-container">
        <p className="heading">{competingTeam}</p>
        <p className="note">{date}</p>
        <p className="note">{venue}</p>
        <p className="note">{result}</p>
      </div>
      <img
        src={competingTeamLogo}
        alt={`latest match ${competingTeam}`}
        className="team-logo"
      />
      <div className="match-details">
        <p className="heading">First Innings</p>
        <p className="note">{firstInnings}</p>
        <p className="heading">Second Innings</p>
        <p className="note">{secondInnings}</p>
        <p className="heading"> Man of the Match</p>
        <p className="note">{manOfTheMatch}</p>
        <p className="heading">Umpires</p>
        <p className="note">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
