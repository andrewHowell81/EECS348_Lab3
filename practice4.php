<?php
    $size = $_POST['size'];

    echo "<div style='text-align: center;'>";
    echo "<br><br><br>";
    echo "<table border ='1' style='width: 50%; margin: 0 auto;'>";
    for ($x = 0; $x<=$size; $x++)
    {
        echo "<tr>";
        if ($x == 0)
        {
            echo "<td></td>";
            for ($i = 1; $i <= $size; $i++)
        {
            echo "<td>" . $i . "</td>";
        }
        }
        else
        {
            echo "<td>" . $x . "</td>";
            for ($i = 1; $i <= $size; $i++)
            {
                echo "<td>" . $i*$x . "</td>";
            }
        }
        echo "</tr>";
    }
    echo "</table>";
?>