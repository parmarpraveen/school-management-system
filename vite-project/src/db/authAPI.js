import supabase from "../utils/supabase";

export const signUp = async (email, password , options) => {
    if(!email || !password){alert("Please fill in all fields."); return;}
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options
    });
    if (error) alert(error);
    return data;
};

export const signIn = async (email, password) => {
    if(!email || !password){alert("Please fill in all fields."); return;}
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });
    if (error) alert(error);
    return data;
};

export const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) alert(error);
};


