<template>
  <div class="h-100 d-flex align-center justify-space-between">
    <!--  Footer: left content -->
    <span class="d-flex align-center">
      &copy;
      {{ new Date().getFullYear() }}
      Made With
      <VIcon
        icon="ri-heart-2-line"
        color="error"
        size="1.25rem"
        class="mx-1"
      />
      By <a
        href="https://futechnepal.com"
        target="_blank"
        rel="noopener noreferrer"
        class="text-primary ms-1"
      >Futech Solution</a>
    </span>
  </div>
</template>
