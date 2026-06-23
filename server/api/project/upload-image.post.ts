export default defineEventHandler(async (event) => {
  const userSession = (await getUserSession(event)) as any;

  const formData = await readFormData(event);

  const response: any = await $fetch("http://localhost:8090/api/v1/campaigns-images", {
    method: "POST",
    body: formData,
    headers: {
      Authorization: `Bearer ${userSession.token}`,
    },
  });

  return response;
});
