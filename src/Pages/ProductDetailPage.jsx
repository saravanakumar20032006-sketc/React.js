import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const StarRating = ({ rating = 0, size = "h-4 w-4" }) => {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`${size} ${
            star <= rounded
              ? "text-yellow-400"
              : "text-gray-300 dark:text-gray-600"
          }`}
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M13.8 4.2a2 2 0 0 0-3.6 0L8.4 8.4l-4.6.3a2 2 0 0 0-1.1 3.5l3.5 3-1 4.4c-.5 1.7 1.4 3 2.9 2.1l3.9-2.3 3.9 2.3c1.5 1 3.4-.4 3-2.1l-1-4.4 3.4-3a2 2 0 0 0-1.1-3.5l-4.6-.3-1.8-4.2Z" />
        </svg>
      ))}
    </div>
  );
};

const ProductDetailSkeleton = () => (
  <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
    <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
      <div className="mb-6 h-5 w-64 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
      <div className="grid gap-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:grid-cols-2 lg:p-10">
        <div className="space-y-4">
          <div className="h-96 w-full animate-pulse rounded-xl bg-gray-200 dark:bg-gray-700" />
          <div className="flex gap-3">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-20 w-20 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700"
              />
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <div className="h-6 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-9 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-5 w-48 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-10 w-40 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          <div className="space-y-2">
            <div className="h-4 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
          </div>
          <div className="h-12 w-full animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700" />
        </div>
      </div>
    </div>
  </section>
);

const ProductDetailPage = () => {
  const { product_id } = useParams();

  const [productDetail, setProductDetail] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchDataById = async () => {
      setLoading(true);
      setError("");
      setAddedToCart(false);

      try {
        const productRes = await fetch(
          `https://dummyjson.com/products/${product_id}`
        );

        if (!productRes.ok) {
          throw new Error("Product not found");
        }

        const productData = await productRes.json();

        if (!ignore) {
          setProductDetail(productData);
          setSelectedImage(
            productData.images?.[0] || productData.thumbnail || ""
          );
          setQuantity(productData.minimumOrderQuantity || 1);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Failed to load product details");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchDataById();

    return () => {
      ignore = true;
    };
  }, [product_id]);

  if (loading) {
    return <ProductDetailSkeleton />;
  }

  if (error || !productDetail) {
    return (
      <section className="bg-gray-50 py-16 antialiased dark:bg-gray-900">
        <div className="mx-auto max-w-lg rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Unable to load product
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {error || "The requested product could not be found."}
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center rounded-lg bg-primary-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
          >
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  const images =
    productDetail.images?.length > 0
      ? productDetail.images
      : productDetail.thumbnail
      ? [productDetail.thumbnail]
      : [];

  const discount = Number(productDetail.discountPercentage || 0);
  const price = Number(productDetail.price || 0);
  const originalPrice =
    discount > 0 && discount < 100
      ? (price / (1 - discount / 100)).toFixed(2)
      : null;

  const isOutOfStock =
    productDetail.stock === 0 ||
    productDetail.availabilityStatus === "Out of Stock";

  const minQty = productDetail.minimumOrderQuantity || 1;
  const maxQty = productDetail.stock > 0 ? productDetail.stock : minQty;

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const specRows = [
    { label: "Brand", value: productDetail.brand },
    { label: "Category", value: productDetail.category },
    { label: "SKU", value: productDetail.sku },
    {
      label: "Weight",
      value: productDetail.weight ? `${productDetail.weight} g` : null,
    },
    {
      label: "Dimensions",
      value: productDetail.dimensions
        ? `${productDetail.dimensions.width} × ${productDetail.dimensions.height} × ${productDetail.dimensions.depth} cm`
        : null,
    },
    {
      label: "Min. Order Qty",
      value: productDetail.minimumOrderQuantity
        ? `${productDetail.minimumOrderQuantity} units`
        : null,
    },
    { label: "Barcode", value: productDetail.meta?.barcode },
  ].filter((row) => row.value);

  return (
    <section className="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
      <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
        {/* Breadcrumb */}
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-medium text-gray-700 hover:text-primary-700 dark:text-gray-300 dark:hover:text-white"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Products
          </Link>
          <span>/</span>
          {productDetail.category && (
            <>
              <span className="capitalize">{productDetail.category}</span>
              <span>/</span>
            </>
          )}
          <span className="truncate font-medium text-gray-900 dark:text-white">
            {productDetail.title}
          </span>
        </nav>

        {/* Main Product Card */}
        <div className="grid gap-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-6">
            <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50 p-6 dark:border-gray-700 dark:bg-gray-900/60 sm:h-[420px]">
              {discount > 0 && (
                <span className="absolute left-4 top-4 rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-800 dark:bg-primary-900 dark:text-primary-300">
                  {discount.toFixed(0)}% OFF
                </span>
              )}
              {productDetail.availabilityStatus && (
                <span
                  className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
                    isOutOfStock
                      ? "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300"
                      : productDetail.availabilityStatus === "Low Stock"
                      ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                      : "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                  }`}
                >
                  {productDetail.availabilityStatus}
                </span>
              )}
              <img
                src={selectedImage || productDetail.thumbnail}
                alt={productDetail.title}
                className="max-h-full w-auto object-contain transition-transform duration-300 hover:scale-105"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {images.map((imgUrl, index) => {
                  const isActive = imgUrl === selectedImage;
                  return (
                    <button
                      key={`${imgUrl}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(imgUrl)}
                      className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg border bg-gray-50 p-1.5 transition dark:bg-gray-900/60 ${
                        isActive
                          ? "border-primary-600 ring-2 ring-primary-200 dark:border-primary-500 dark:ring-primary-900"
                          : "border-gray-200 hover:border-gray-400 dark:border-gray-700 dark:hover:border-gray-500"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${productDetail.title} view ${index + 1}`}
                        className="h-full w-full object-contain"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Category / Brand / SKU */}
              <div className="flex flex-wrap items-center gap-2">
                {productDetail.category && (
                  <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium uppercase tracking-wide text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                    {productDetail.category}
                  </span>
                )}
                {productDetail.brand && (
                  <span className="rounded-md bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-700 dark:bg-primary-900/40 dark:text-primary-300">
                    {productDetail.brand}
                  </span>
                )}
                {productDetail.sku && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    SKU: {productDetail.sku}
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
                {productDetail.title}
              </h1>

              {/* Rating */}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <StarRating rating={productDetail.rating} size="h-5 w-5" />
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {Number(productDetail.rating || 0).toFixed(1)}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  ({productDetail.reviews?.length || 0} reviews)
                </span>
                <span className="text-gray-300 dark:text-gray-600">•</span>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {productDetail.stock} in stock
                </span>
              </div>

              {/* Price */}
              <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y border-gray-100 py-4 dark:border-gray-700">
                <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                  ${price.toFixed(2)}
                </span>
                {originalPrice && (
                  <span className="text-lg text-gray-400 line-through">
                    ${originalPrice}
                  </span>
                )}
                {discount > 0 && (
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                    Save {discount.toFixed(1)}%
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="mt-5 text-base leading-relaxed text-gray-600 dark:text-gray-300">
                {productDetail.description}
              </p>

              {/* Tags */}
              {productDetail.tags?.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {productDetail.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-gray-200 px-3 py-0.5 text-xs font-medium text-gray-600 dark:border-gray-600 dark:text-gray-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Quantity & Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="flex items-center rounded-lg border border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-700">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => Math.max(minQty, prev - 1))
                    }
                    disabled={quantity <= minQty || isOutOfStock}
                    className="px-3.5 py-2.5 text-lg font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-gray-200 dark:hover:bg-gray-600"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="min-w-[2.5rem] text-center text-sm font-semibold text-gray-900 dark:text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => Math.min(maxQty, prev + 1))
                    }
                    disabled={quantity >= maxQty || isOutOfStock}
                    className="px-3.5 py-2.5 text-lg font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:text-gray-200 dark:hover:bg-gray-600"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-300 disabled:cursor-not-allowed disabled:bg-gray-400 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4h1.5L8 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.75-3H7.5M11 7H6.312M17 4v6m-3-3h6"
                    />
                  </svg>
                  {isOutOfStock
                    ? "Out of Stock"
                    : addedToCart
                    ? "Added to Cart!"
                    : `Add to Cart • $${(price * quantity).toFixed(2)}`}
                </button>

                <button
                  type="button"
                  onClick={() => setIsWishlisted((prev) => !prev)}
                  className={`inline-flex items-center justify-center rounded-lg border p-3 transition ${
                    isWishlisted
                      ? "border-rose-300 bg-rose-50 text-rose-600 dark:border-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
                      : "border-gray-300 bg-white text-gray-600 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <svg
                    className="h-5 w-5"
                    fill={isWishlisted ? "currentColor" : "none"}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6C6.5 1 1 8 5.8 13l6.2 7 6.2-7C23 8 17.5 1 12 6Z"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Fulfillment & Policy Highlights */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {productDetail.shippingInformation && (
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3.5 dark:border-gray-700 dark:bg-gray-900/50">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Shipping
                  </p>
                  <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                    {productDetail.shippingInformation}
                  </p>
                </div>
              )}
              {productDetail.warrantyInformation && (
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3.5 dark:border-gray-700 dark:bg-gray-900/50">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Warranty
                  </p>
                  <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                    {productDetail.warrantyInformation}
                  </p>
                </div>
              )}
              {productDetail.returnPolicy && (
                <div className="rounded-xl border border-gray-100 bg-gray-50 p-3.5 dark:border-gray-700 dark:bg-gray-900/50">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                    Returns
                  </p>
                  <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                    {productDetail.returnPolicy}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Specifications & Customer Reviews */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Specifications */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:col-span-5">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Product Specifications
            </h2>
            <dl className="mt-4 divide-y divide-gray-100 dark:divide-gray-700">
              {specRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 py-3 text-sm"
                >
                  <dt className="text-gray-500 dark:text-gray-400">
                    {row.label}
                  </dt>
                  <dd className="text-right font-medium capitalize text-gray-900 dark:text-white">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Reviews */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Customer Reviews
              </h2>
              <div className="flex items-center gap-2">
                <StarRating rating={productDetail.rating} />
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {Number(productDetail.rating || 0).toFixed(1)} / 5
                </span>
              </div>
            </div>

            {productDetail.reviews?.length > 0 ? (
              <div className="mt-4 space-y-4">
                {productDetail.reviews.map((review, index) => (
                  <div
                    key={`${review.reviewerName}-${index}`}
                    className="rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900/50"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {review.reviewerName}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {review.date
                            ? new Date(review.date).toLocaleDateString()
                            : ""}
                        </p>
                      </div>
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="mt-2.5 text-sm text-gray-700 dark:text-gray-300">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                No reviews available for this product yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailPage;
