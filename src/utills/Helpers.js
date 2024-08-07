class Helper {
  transform = (head) => {
    return head
      ?.toLowerCase()
      ?.replace(/ /g, "_")
    //   ?.replace(/[^a-z_]/g, "");
  };
}
export default new Helper();
