export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  try {
    const response: any = await $fetch(
      "http://localhost:8090/api/v1/sessions",
      {
        method: "POST",
        body,
      },
    );

    const { token, ...user } = response.data;

    await setUserSession(event, {
      user,
      token,
    });

    return { success: true };
  } catch (error: any) {
    throw createError({
      statusCode: 401,
      message: "Email atau password salah",
    });
  }
});
