import {useAppSelector} from "../../app/hooks.ts";

const ProfileData = () => {
    const {firstName, lastName, login, role} = useAppSelector(state => state.user);
    return (
        <>
            <p>First name: {firstName}</p>
            <p>Last name: {lastName}</p>
            <p>Login: {login}</p>
            <ul>
                {role.map(role => <li key={role}>{role}</li>)}
            </ul>

        </>
    );
};

export default ProfileData;