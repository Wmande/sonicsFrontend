/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect } from "react";
import axios from "axios";
import "../../../app/globals.css";
import Nav from "../../components/navhoopsSub";
import Nav2 from "../../components/navhoops2";
import Footer from "../../components/footer";
import { useRouter } from "next/router";
import Ball from '../../components/ball'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner, faCircleExclamation } from "@fortawesome/free-solid-svg-icons";

const EventDetail = () => {
  const [event, setEvent] = useState(null);
  const [imageSrc, setImageSrc] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    if (!router.isReady || !id) return;

    const fetchEvent = async () => {
      setIsLoading(true);
      setError(null);
      const url = `${process.env.NEXT_PUBLIC_API_URL}/api/events/${id}`;
      console.log("Requesting URL:", url);
      try {
        const response = await axios.get(url);
        console.log("API Response:", response.data);
        if (response.data.success && response.data.data) {
          setEvent(response.data.data);
          setImageSrc(response.data.data.imageUrl);
        } else {
          setError("Event not found or invalid response");
        }
      } catch (err) {
        if (err.response?.status === 404) {
          setError(`Event with ID ${id} not found`);
        } else {
          setError(err.response?.data?.error || "Something went wrong, try again later.");
        }
        console.error("Axios Error:", {
          status: err.response?.status,
          data: err.response?.data,
          message: err.message,
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvent();
  }, [router.isReady, id]);

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this event?")) return;

    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/events/${id}`;
    try {
      const response = await axios.delete(url);
      if (response.data.success) {
        alert("Event deleted successfully");
        router.push("/events");
      } else {
        setError("Failed to delete event: " + response.data.error);
      }
    } catch (err) {
      setError("Error deleting event: " + (err.response?.data?.error || err.message));
    }
  };

  const handleImageError = () => {
    console.error("Image failed to load:", event?.imageUrl);
    setImageSrc("/fallback-image.jpg");
  };

  if (error) {
    return (
      <div className="w-full m-auto mt-40">
        <p className="text-center text-red-500">{error}</p>
      </div>
    );
  }

  if (isLoading || !event) {
    return (
      <>
      <div className="pb-8 sticky top-0 z-50">
        <Nav />
      </div>
      <div className="relative z-40">
        <Nav2 />
      </div>
      
      <div className="w-full m-auto mt-40">
        <div className="text-center">
          <Ball/>
          <span>
          <h1 className="font-kalnia2">Please wait...</h1>
          </span>
        </div>
      </div>
      </>
    );
  }

  return (
    <div className="bg-neutral-100">
      <div className="pb-8 sticky top-0 z-50">
        <Nav />
      </div>
      <div className="relative z-40">
        <Nav2 />
      </div>
      {/* <div className="mx-auto text-center ring-1 w-fit ring-red-300 rounded-lg px-1 mt-20">
        <div className="text-red-400/90 mt-2 text-sm font-fredoka">
          <FontAwesomeIcon
            icon={faCircleExclamation}
            className="w-4 h-4 text-orange-600 mr-1 text-center"
          />
          <div className="text-gray-600">
            Event details are for informational purposes only.
          </div>
        </div>
      </div> */}
      <div className="h-12"></div>

      <div className="pl-8 m-auto mt-28 max-w-4xl lg:grid lg:grid-cols-2 flex flex-col">
        <div className="m-auto">
          {imageSrc && (
            <img
              src={imageSrc}
              alt={event.name || "Event Image"}
              className="hover:opacity-75 lg:h-full lg:w-[400px] w-[250px] h-full object-cover mt-4 mx-auto rounded-lg mb-8"
              onError={handleImageError}
              placeholder="/eight.png"
            />
          )}
        </div>
        <div className="p-4 flex flex-col sm:text-wrap mx-auto my-auto">
          <h1 className="text-center pb-2 font-kalnia text-2xl">{event.name}</h1>
          <p className="text-center text-zinc-900/75">{event.description}</p>
          <p className="text-center text-gray-500 mt-1">
            <strong>Created:</strong> {event.date}
          </p>
        </div>
      </div>

      {/* <div className="mx-auto text-center mt-4 flex justify-center gap-4">
        <Link
          href="/events"
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
        >
          Back to Events
        </Link>
        <button
          onClick={handleDelete}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors hover:scale-110 transition-transform"
        >
          Delete Event
        </button>
      </div> */}
      <Footer/>
    </div>
  );
};

export default EventDetail;