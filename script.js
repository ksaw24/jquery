$(document).ready(function(){

    // DataTable
    let table = $('#taskTable').DataTable();
  
    // WALIDACJA
    $("#taskForm").validate({
      rules: {
        task: {
          required: true,
          minlength: 3
        }
      },
      submitHandler: function(form){
  
        let taskText = $("#taskInput").val();
  
        // Dodanie zadania
        let newRow = table.row.add([
          taskText,
          "❌",
          "<button class='doneBtn btn btn-success btn-sm'>✔</button> " +
          "<button class='deleteBtn btn btn-danger btn-sm'>❌</button>"
        ]).draw(false).node();
  
        // efekt fade
        $(newRow).hide().fadeIn();
  
        $("#taskInput").val("");
  
        return false;
      }
    });
  
    // USUWANIE
    $('#taskTable tbody').on('click', '.deleteBtn', function(){
      let row = table.row($(this).parents('tr'));
      $(row.node()).fadeOut(500, function(){
        row.remove().draw();
      });
    });
  
    // OZNACZ JAKO ZROBIONE
    $('#taskTable tbody').on('click', '.doneBtn', function(){
      let row = $(this).parents('tr');
  
      $(row).toggleClass("done");
  
      let statusCell = table.cell(row, 1);
      let current = statusCell.data();
  
      statusCell.data(current === "✔" ? "❌" : "✔").draw();
  
      $(row).animate({opacity: 0.5}).animate({opacity: 1});
    });
  
    // HOVER
    $('#taskTable tbody').on('mouseenter', 'tr', function(){
      $(this).addClass("highlight");
    });
  
    $('#taskTable tbody').on('mouseleave', 'tr', function(){
      $(this).removeClass("highlight");
    });
  
    // POKAŻ/UKRYJ
    $("#toggleTasks").click(function(){
      $("#taskTable").slideToggle();
    });
  
  });