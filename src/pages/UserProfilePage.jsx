import classes from "./UserProfile.module.css"

import ProfileForm from "../components/profileForm/ProfileForm";

const UserProfilePage = () => {
    return ( 
        <section className={classes.profile}>
            <h1>Your User Profile</h1>
            <ProfileForm />
        </section>
        
     );
}
 
export default UserProfilePage;