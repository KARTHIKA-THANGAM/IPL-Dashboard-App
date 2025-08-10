// Write your code here
import './index.css'

const MatchCard = props => {
  const {match} = props
  const {competingTeamLogo, competingTeam, matchStatus, result} = match
  const resultClassName = result === 'won' ? 'result won' : 'result'
  return (
    <li className="match-container">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="logo"
      />
      <p className="team-name">{competingTeam}</p>
      <p className="match-status">{matchStatus}</p>
      <p className={resultClassName}>{result}</p>
    </li>
  )
}
export default MatchCard
