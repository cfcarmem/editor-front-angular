import { Component, AfterViewInit } from '@angular/core';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

declare var $: any;

@Component({
  selector: 'app-editor',
  standalone: true,
  imports: [CKEditorModule, FormsModule, CommonModule],
  templateUrl: './editor.component.html',
  styleUrls: ['./editor.component.css']
})
export class EditorComponent implements AfterViewInit {

  public Editor = ClassicEditor as any;
    
  public tiposTratamentos = [
    { id: 1, nome: 'Fisioterapia' },
    { id: 2, nome: 'Acupuntura' },
    { id: 3, nome: 'Massagem' },
    { id: 4, nome: 'Pilates' },
    { id: 5, nome: 'Yoga' }
  ];

  public editorData = '<p>Bem-vinda ao Editorando com CKEditor!</p>';
  public selecionados: string[] = [];

  ngAfterViewInit(): void {
    $('#tratamentos')
      .select2({
        placeholder: 'Selecione os tratamentos',
        closeOnSelect: false,
        width: '300px',
        minimumResultsForSearch: 0 // força o filtro
      })
      .on('change', () => {
         ($('#tratamentos').val() as string[] || []).map(Number);
      });
  }

  salvar(){
    console.log('Conteúdo do editor:', this.editorData);
  }
}