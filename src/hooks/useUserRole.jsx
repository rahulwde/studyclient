import { useQuery } from "@tanstack/react-query";
import { use } from "react";
import { AuthContext } from "../components/Context/AuthContext";
import useAxiosSecure from "./useAxiosSecure";
 

const useUserRole = () => {
  const { user, loading } =  use(AuthContext)
  const axiosSecure = useAxiosSecure()
  console.log(user.email)

  const { data: roleData, isLoading, error, refetch } = useQuery({
    enabled: !loading && !!user?.email,
    queryKey: ["user-role", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users/role/${user.email}`);
      
      return res.data.role;
    },
  });

  return { role: roleData, roleLoading:isLoading, error, refetch };
};

export default useUserRole;
