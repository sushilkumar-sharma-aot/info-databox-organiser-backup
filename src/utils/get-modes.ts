const getModes = (id: number) => {
  const offlineLabel =
    id == 1 ? "Clinic" : id == 2 ? "Office" : "Clinic/Office";
  return [
    {
      value: "all",
      label: "All",
    },
    { value: "ONLINE", label: "Online" },
    { value: "OFFLINE", label: offlineLabel },
    { value: "HOMEVISIT", label: "Home Visit" },
  ];
};

export default getModes;
