import PlatformAdvantages from "../Home/PlatformAdvantages"
import PlatformOverview from "../Home/PlatformOverview"
import PlatformWorkflow from "../Home/PlatformWorkflow"
import RoleBasedAccess from "../Home/RoleBasedAccess"


const HomePage = () => {
  return (
    <main>
      <PlatformOverview/>
      <RoleBasedAccess/>
      <PlatformWorkflow/>
      <PlatformAdvantages/>
    </main>
  )
}

export default HomePage
