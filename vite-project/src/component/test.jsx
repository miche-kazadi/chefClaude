import React, { useState } from "react";

export default function Test() {
  const [unMessageRead, setUnMessageRead] = useState([]);

  return (
    <div>
      {unMessageRead.length > 0 && (
        <h1>
          Hello world! You have {unMessageRead.length} unread message
          {unMessageRead.length > 1 ? "s" : ""}.
        </h1>
      )}
    </div>
  );
}
