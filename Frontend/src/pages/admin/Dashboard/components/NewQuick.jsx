
import QuickActions from "./QuickActions";
import NewUsersToday from "./NewUsersToday";

const NewQuick = () => {
  return (
    <div className="mt-4  flex w-full flex-col gap-3 lg:flex-row">
      <div >
        <QuickActions />
      </div>

      <div >
        <NewUsersToday />
      </div>
    </div>
  );
};

export default NewQuick;