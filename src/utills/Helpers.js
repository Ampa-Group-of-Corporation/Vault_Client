class Helper {
  transform = (head) => {
    return head
      ?.toLowerCase()
      ?.replace(/ /g, "_")
    //   ?.replace(/[^a-z_]/g, "");
  };

transformString=(input)=>{
  let words = input.split('_');

  let transformed = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  return transformed;
}

}
export default new Helper();
